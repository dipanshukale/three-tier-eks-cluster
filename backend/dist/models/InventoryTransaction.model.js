"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryTransaction = void 0;
const mongoose_1 = require("mongoose");
const inventoryTransactionSchema = new mongoose_1.Schema({
    inventory: { type: mongoose_1.Schema.Types.ObjectId, ref: "Inventory", required: true, index: true },
    product: { type: mongoose_1.Schema.Types.ObjectId, ref: "Product", required: true, index: true },
    transactionType: { type: String, enum: ["RECEIPT", "RESERVATION", "ALLOCATION", "ADJUSTMENT", "DAMAGE", "EXPIRY", "SALE"], required: true },
    quantityDelta: { type: Number, required: true },
    unit: { type: String, required: true },
    balanceAfter: { type: Number, required: true, min: 0 },
    reason: { type: String, required: true },
    referenceType: String,
    referenceId: mongoose_1.Schema.Types.ObjectId,
    performedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
}, { timestamps: true });
inventoryTransactionSchema.index({ inventory: 1, createdAt: -1 });
exports.InventoryTransaction = (0, mongoose_1.model)("InventoryTransaction", inventoryTransactionSchema);
