import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import type { AccessTokenPayload } from "../types/express.js";

export function requireAuth(request: Request, response: Response, next: NextFunction): void {
  const authorization = request.header("authorization");
  if (!authorization?.startsWith("Bearer ")) {
    response.status(401).json({
      error: { code: "UNAUTHENTICATED", message: "Authentication is required." },
    });
    return;
  }

  try {
    const payload = jwt.verify(authorization.slice(7), env.jwtSecret) as AccessTokenPayload;
    request.auth = { id: payload.sub, role: payload.role };
    next();
  } catch {
    response.status(401).json({
      error: { code: "INVALID_TOKEN", message: "The access token is invalid or expired." },
    });
  }
}
