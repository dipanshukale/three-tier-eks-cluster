"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.healthRouter = void 0;
const express_1 = require("express");
const mongoose_1 = __importDefault(require("mongoose"));
exports.healthRouter = (0, express_1.Router)();
exports.healthRouter.get("/live", (_request, response) => {
    response.status(200).json({ status: "ok", service: "dairyflow-api" });
});
exports.healthRouter.get("/ready", (_request, response) => {
    const ready = mongoose_1.default.connection.readyState === 1;
    response.status(ready ? 200 : 503).json({
        status: ready ? "ready" : "degraded",
        database: ready ? "connected" : "disconnected",
    });
});
