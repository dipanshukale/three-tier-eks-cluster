import argon2 from "argon2";
import jwt, { type SignOptions } from "jsonwebtoken";
import { env } from "../config/env.js";
import { User } from "../models/index.js";
import type { AccessTokenPayload } from "../types/express.js";

export class InvalidCredentialsError extends Error {
  constructor() {
    super("Invalid email or password.");
    this.name = "InvalidCredentialsError";
  }
}

function createAccessToken(userId: string, role: string): string {
  const payload: AccessTokenPayload = { sub: userId, role };
  return jwt.sign(payload, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn as SignOptions["expiresIn"],
  });
}

export async function registerCustomer(input: { name: string; email: string; password: string }) {
  const existing = await User.findOne({ email: input.email.toLowerCase() });
  if (existing) {
    const error = new Error("An account with this email already exists.");
    error.name = "ConflictError";
    throw error;
  }

  const passwordHash = await argon2.hash(input.password);
  const user = await User.create({
    name: input.name,
    email: input.email.toLowerCase(),
    passwordHash,
    role: "CUSTOMER",
  });

  return {
    user: { id: String(user._id), name: user.name, email: user.email, role: user.role },
    accessToken: createAccessToken(String(user._id), user.role),
  };
}

export async function login(input: { email: string; password: string }) {
  const user = await User.findOne({ email: input.email.toLowerCase() }).select("+passwordHash");
  if (!user || !user.isActive) {
    throw new InvalidCredentialsError();
  }

  const valid = await argon2.verify(user.passwordHash, input.password);
  if (!valid) {
    throw new InvalidCredentialsError();
  }

  return {
    user: { id: String(user._id), name: user.name, email: user.email, role: user.role },
    accessToken: createAccessToken(String(user._id), user.role),
  };
}
