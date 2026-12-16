"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Delivery = void 0;
const mongoose_1 = require("mongoose");
const deliverySchema = new mongoose_1.Schema({
    order: { type: mongoose_1.Schema.Types.ObjectId, ref: "CustomerOrder", required: true, unique: true },
    assignedTo: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
    status: { type: String, enum: ["ASSIGNED", "PICKED_UP", "IN_TRANSIT", "DELIVERED", "FAILED"], default: "ASSIGNED", index: true },
    trackingCode: { type: String, required: true, unique: true },
    estimatedDeliveryAt: Date,
    deliveredAt: Date,
}, { timestamps: true });
exports.Delivery = (0, mongoose_1.model)("Delivery", deliverySchema);
