"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderItem = void 0;
const mongoose_1 = require("mongoose");
const orderItemSchema = new mongoose_1.Schema({
    order: { type: mongoose_1.Schema.Types.ObjectId, ref: "CustomerOrder" },
    product: { type: mongoose_1.Schema.Types.ObjectId, ref: "Product", required: true, index: true },
    inventoryLots: [{
            inventory: { type: mongoose_1.Schema.Types.ObjectId, ref: "Inventory", required: true },
            quantity: { type: Number, required: true, min: 0 },
        }],
    quantity: { type: Number, required: true, min: 0.01 },
    unitPrice: { type: Number, required: true, min: 0 },
    lineTotal: { type: Number, required: true, min: 0 },
}, { timestamps: true });
exports.OrderItem = (0, mongoose_1.model)("OrderItem", orderItemSchema);
