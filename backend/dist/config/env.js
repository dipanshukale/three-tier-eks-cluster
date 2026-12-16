"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
require("dotenv/config");
function required(name, fallback) {
    const value = process.env[name] ?? fallback;
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
}
exports.env = {
    nodeEnv: process.env.NODE_ENV ?? "development",
    port: Number(process.env.PORT ?? 5000),
    mongoUri: required("MONGODB_URI", "mongodb://127.0.0.1:27017/dairyflow"),
    jwtSecret: required("JWT_SECRET", "development-only-change-before-production"),
    jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "15m",
    corsOrigin: process.env.CORS_ORIGIN ?? "http://dairy.local",
};
