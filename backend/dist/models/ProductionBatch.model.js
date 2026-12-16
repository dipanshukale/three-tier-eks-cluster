"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductionBatch = void 0;
const mongoose_1 = require("mongoose");
const productionBatchSchema = new mongoose_1.Schema({
    batchCode: { type: String, required: true, unique: true },
    recipe: { type: mongoose_1.Schema.Types.ObjectId, ref: "Recipe", required: true },
    product: { type: mongoose_1.Schema.Types.ObjectId, ref: "Product", required: true },
    inputLots: [{
            lotType: { type: String, enum: ["MILK_COLLECTION", "INVENTORY", "PRODUCTION_BATCH"], required: true },
            lotId: { type: mongoose_1.Schema.Types.ObjectId, required: true },
            quantity: { type: Number, required: true, min: 0 },
            unit: { type: String, required: true },
        }],
    outputQuantity: { type: Number, min: 0 },
    outputUnit: String,
    lossQuantity: { type: Number, default: 0, min: 0 },
    equipmentIds: [{ type: String }],
    operatorIds: [{ type: mongoose_1.Schema.Types.ObjectId, ref: "User" }],
    processingParameters: { type: mongoose_1.Schema.Types.Mixed },
    status: {
        type: String,
        enum: ["PLANNED", "QUALITY_PENDING", "IN_PROGRESS", "COMPLETED", "REJECTED", "CANCELLED"],
        default: "PLANNED",
        index: true,
    },
    startedAt: Date,
    completedAt: Date,
}, { timestamps: true });
productionBatchSchema.index({ status: 1, startedAt: -1 });
exports.ProductionBatch = (0, mongoose_1.model)("ProductionBatch", productionBatchSchema);
