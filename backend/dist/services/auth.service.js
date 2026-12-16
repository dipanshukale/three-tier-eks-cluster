"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvalidCredentialsError = void 0;
exports.registerCustomer = registerCustomer;
exports.login = login;
const argon2_1 = __importDefault(require("argon2"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_js_1 = require("../config/env.js");
const index_js_1 = require("../models/index.js");
class InvalidCredentialsError extends Error {
    constructor() {
        super("Invalid email or password.");
        this.name = "InvalidCredentialsError";
    }
}
exports.InvalidCredentialsError = InvalidCredentialsError;
function createAccessToken(userId, role) {
    const payload = { sub: userId, role };
    return jsonwebtoken_1.default.sign(payload, env_js_1.env.jwtSecret, {
        expiresIn: env_js_1.env.jwtExpiresIn,
    });
}
async function registerCustomer(input) {
    const existing = await index_js_1.User.findOne({ email: input.email.toLowerCase() });
    if (existing) {
        const error = new Error("An account with this email already exists.");
        error.name = "ConflictError";
        throw error;
    }
    const passwordHash = await argon2_1.default.hash(input.password);
    const user = await index_js_1.User.create({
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
async function login(input) {
    const user = await index_js_1.User.findOne({ email: input.email.toLowerCase() }).select("+passwordHash");
    if (!user || !user.isActive) {
        throw new InvalidCredentialsError();
    }
    const valid = await argon2_1.default.verify(user.passwordHash, input.password);
    if (!valid) {
        throw new InvalidCredentialsError();
    }
    return {
        user: { id: String(user._id), name: user.name, email: user.email, role: user.role },
        accessToken: createAccessToken(String(user._id), user.role),
    };
}
