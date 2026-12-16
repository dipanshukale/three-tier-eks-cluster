import type { JwtPayload } from "jsonwebtoken";

declare global {
  namespace Express {
    interface Request {
      auth?: {
        id: string;
        role: string;
      };
    }
  }
}

export type AccessTokenPayload = JwtPayload & {
  sub: string;
  role: string;
};
