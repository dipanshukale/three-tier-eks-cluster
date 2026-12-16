import { Router } from "express";
import { currentUser, loginUser, register } from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { loginSchema, registerSchema } from "../validators/auth.validators.js";

export const authRouter = Router();

authRouter.post("/register", validate(registerSchema), register);
authRouter.post("/login", validate(loginSchema), loginUser);
authRouter.get("/me", requireAuth, currentUser);
authRouter.post("/logout", requireAuth, (_request, response) => {
  response.status(200).json({ data: { loggedOut: true } });
});
