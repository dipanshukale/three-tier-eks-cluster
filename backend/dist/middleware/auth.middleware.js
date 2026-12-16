"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = requireAuth;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_js_1 = require("../config/env.js");
function requireAuth(request, response, next) {
    const authorization = request.header("authorization");
    if (!authorization?.startsWith("Bearer ")) {
        response.status(401).json({
            error: { code: "UNAUTHENTICATED", message: "Authentication is required." },
        });
        return;
    }
    try {
        const payload = jsonwebtoken_1.default.verify(authorization.slice(7), env_js_1.env.jwtSecret);
        request.auth = { id: payload.sub, role: payload.role };
        next();
    }
    catch {
        response.status(401).json({
            error: { code: "INVALID_TOKEN", message: "The access token is invalid or expired." },
        });
    }
}
