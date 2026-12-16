"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerOrder = void 0;
const mongoose_1 = require("mongoose");
const deliveryAddressSchema = new mongoose_1.Schema({
    label: String,
    recipientName: { type: String, required: true },
    phone: { type: String, required: true },
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    postalCode: { type: String, required: true },
    country: { type: String, required: true },
}, { _id: false });
const customerOrderSchema = new mongoose_1.Schema({
    orderNumber: { type: String, required: true, unique: true },
    customer: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    items: [{ type: mongoose_1.Schema.Types.ObjectId, ref: "OrderItem", required: true }],
    deliveryAddress: { type: deliveryAddressSchema, required: true },
    status: {
        type: String,
        enum: ["PENDING", "CONFIRMED", "PROCESSING", "PACKED", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"],
        default: "PENDING",
        index: true,
    },
    subtotal: { type: Number, required: true, min: 0 },
    deliveryFee: { type: Number, required: true, default: 0, min: 0 },
    total: { type: Number, required: true, min: 0 },
    payment: {
        adapter: { type: String, enum: ["MOCK", "SANDBOX"], required: true },
        status: { type: String, enum: ["NOT_STARTED", "PENDING", "SUCCEEDED", "FAILED", "REFUNDED"], default: "NOT_STARTED" },
        externalReference: String,
    },
}, { timestamps: true });
customerOrderSchema.index({ customer: 1, createdAt: -1 });
exports.CustomerOrder = (0, mongoose_1.model)("CustomerOrder", customerOrderSchema);
