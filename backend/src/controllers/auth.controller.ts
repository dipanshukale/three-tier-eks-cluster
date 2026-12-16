import type { Request, Response } from "express";
import {
  InvalidCredentialsError,
  login,
  registerCustomer,
} from "../services/auth.service.js";
import { User } from "../models/index.js";

export async function register(request: Request, response: Response): Promise<void> {
  try {
    const result = await registerCustomer(request.body);
    response.status(201).json({ data: result });
  } catch (error) {
    if (error instanceof Error && error.name === "ConflictError") {
      response.status(409).json({
        error: { code: "EMAIL_IN_USE", message: error.message },
      });
      return;
    }
    throw error;
  }
}

export async function loginUser(request: Request, response: Response): Promise<void> {
  try {
    const result = await login(request.body);
    response.status(200).json({ data: result });
  } catch (error) {
    if (error instanceof InvalidCredentialsError) {
      response.status(401).json({
        error: { code: "INVALID_CREDENTIALS", message: error.message },
      });
      return;
    }

    throw error;
  }
}

export async function currentUser(request: Request, response: Response): Promise<void> {
  if (!request.auth) {
    response.status(401).json({ error: { code: "UNAUTHENTICATED", message: "Authentication is required." } });
    return;
  }

  const user = await User.findById(request.auth.id);
  if (!user || !user.isActive) {
    response.status(401).json({ error: { code: "UNAUTHENTICATED", message: "User is unavailable." } });
    return;
  }

  response.status(200).json({
    data: { id: String(user._id), name: user.name, email: user.email, role: user.role },
  });
}
