"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = require("express");
const auth_controller_js_1 = require("../controllers/auth.controller.js");
const auth_middleware_js_1 = require("../middleware/auth.middleware.js");
const validate_middleware_js_1 = require("../middleware/validate.middleware.js");
const auth_validators_js_1 = require("../validators/auth.validators.js");
exports.authRouter = (0, express_1.Router)();
exports.authRouter.post("/register", (0, validate_middleware_js_1.validate)(auth_validators_js_1.registerSchema), auth_controller_js_1.register);
exports.authRouter.post("/login", (0, validate_middleware_js_1.validate)(auth_validators_js_1.loginSchema), auth_controller_js_1.loginUser);
exports.authRouter.get("/me", auth_middleware_js_1.requireAuth, auth_controller_js_1.currentUser);
exports.authRouter.post("/logout", auth_middleware_js_1.requireAuth, (_request, response) => {
    response.status(200).json({ data: { loggedOut: true } });
});
