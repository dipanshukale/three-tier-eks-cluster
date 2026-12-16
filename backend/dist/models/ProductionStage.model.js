"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductionStage = void 0;
const mongoose_1 = require("mongoose");
const productionStageSchema = new mongoose_1.Schema({
    batch: { type: mongoose_1.Schema.Types.ObjectId, ref: "ProductionBatch", required: true, index: true },
    stageName: { type: String, required: true },
    sequence: { type: Number, required: true, min: 1 },
    description: String,
    parameters: { type: mongoose_1.Schema.Types.Mixed },
    status: { type: String, enum: ["PENDING", "IN_PROGRESS", "COMPLETED", "FAILED"], default: "PENDING" },
    recordedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    startedAt: Date,
    completedAt: Date,
}, { timestamps: true });
productionStageSchema.index({ batch: 1, sequence: 1 }, { unique: true });
exports.ProductionStage = (0, mongoose_1.model)("ProductionStage", productionStageSchema);
