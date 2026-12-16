import type { NextFunction, Request, Response } from "express";

export function requireRoles(...allowedRoles: string[]) {
  return (request: Request, response: Response, next: NextFunction) => {
    if (!request.auth || !allowedRoles.includes(request.auth.role)) {
      response.status(403).json({
        error: { code: "FORBIDDEN", message: "You do not have permission to perform this action." },
      });
      return;
    }
    next();
  };
}
