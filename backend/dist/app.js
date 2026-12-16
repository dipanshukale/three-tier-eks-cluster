"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const pino_http_1 = require("pino-http");
const env_js_1 = require("./config/env.js");
const logger_js_1 = require("./utils/logger.js");
const health_routes_js_1 = require("./routes/health.routes.js");
const auth_routes_js_1 = require("./routes/auth.routes.js");
const catalog_routes_js_1 = require("./routes/catalog.routes.js");
const operations_routes_js_1 = require("./routes/operations.routes.js");
exports.app = (0, express_1.default)();
exports.app.disable("x-powered-by");
exports.app.use((0, helmet_1.default)());
exports.app.use((0, cors_1.default)({ origin: env_js_1.env.corsOrigin, credentials: true }));
exports.app.use(express_1.default.json({ limit: "1mb" }));
exports.app.use((0, pino_http_1.pinoHttp)({ logger: logger_js_1.logger }));
exports.app.use((0, express_rate_limit_1.default)({
    windowMs: 60_000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
}));
exports.app.use("/api/v1/health", health_routes_js_1.healthRouter);
exports.app.use("/api/v1/auth", auth_routes_js_1.authRouter);
exports.app.use("/api/v1/catalog", catalog_routes_js_1.catalogRouter);
exports.app.use("/api/v1/operations", operations_routes_js_1.operationsRouter);
exports.app.use((_request, response) => {
    response.status(404).json({
        error: {
            code: "NOT_FOUND",
            message: "The requested API resource does not exist.",
        },
    });
});
exports.app.use((error, _request, response, _next) => {
    logger_js_1.logger.error({ error }, "Unhandled API error");
    response.status(500).json({
        error: {
            code: "INTERNAL_ERROR",
            message: "An unexpected error occurred.",
        },
    });
});
