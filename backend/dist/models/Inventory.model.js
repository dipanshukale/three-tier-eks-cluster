"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Inventory = void 0;
const mongoose_1 = require("mongoose");
const inventorySchema = new mongoose_1.Schema({
    product: { type: mongoose_1.Schema.Types.ObjectId, ref: "Product", required: true, index: true },
    batchCode: { type: String, required: true, unique: true },
    productionBatch: { type: mongoose_1.Schema.Types.ObjectId, ref: "ProductionBatch" },
    quantity: { type: Number, required: true, min: 0 },
    reservedQuantity: { type: Number, default: 0, min: 0 },
    unit: { type: String, required: true },
    warehouseLocation: { type: String, required: true, index: true },
    manufacturingDate: { type: Date, required: true },
    expiryDate: { type: Date, required: true, index: true },
    status: { type: String, enum: ["AVAILABLE", "QUARANTINE", "DAMAGED", "EXPIRED", "DEPLETED"], default: "QUARANTINE", index: true },
}, { timestamps: true });
inventorySchema.index({ product: 1, expiryDate: 1, status: 1 });
exports.Inventory = (0, mongoose_1.model)("Inventory", inventorySchema);
