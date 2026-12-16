"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_http_1 = __importDefault(require("node:http"));
const app_js_1 = require("./app.js");
const env_js_1 = require("./config/env.js");
const database_js_1 = require("./config/database.js");
const logger_js_1 = require("./utils/logger.js");
async function start() {
    await (0, database_js_1.connectDatabase)();
    const server = node_http_1.default.createServer(app_js_1.app);
    server.listen(env_js_1.env.port, () => {
        logger_js_1.logger.info({ port: env_js_1.env.port }, "DairyFlow API started");
    });
    const shutdown = (signal) => {
        logger_js_1.logger.info({ signal }, "Shutting down DairyFlow API");
        server.close(() => process.exit(0));
    };
    process.once("SIGTERM", () => shutdown("SIGTERM"));
    process.once("SIGINT", () => shutdown("SIGINT"));
}
void start().catch((error) => {
    logger_js_1.logger.fatal({ error }, "Failed to start DairyFlow API");
    process.exit(1);
});
