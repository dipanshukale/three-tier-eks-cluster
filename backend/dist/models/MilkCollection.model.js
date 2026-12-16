"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MilkCollection = void 0;
const mongoose_1 = require("mongoose");
const milkCollectionSchema = new mongoose_1.Schema({
    collectionCode: { type: String, required: true, unique: true },
    supplier: { type: mongoose_1.Schema.Types.ObjectId, ref: "Supplier", required: true, index: true },
    collectedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    quantityLitres: { type: Number, required: true, min: 0.01 },
    fatPercentage: { type: Number, required: true, min: 0, max: 100 },
    snfPercentage: { type: Number, required: true, min: 0, max: 100 },
    temperatureCelsius: { type: Number, required: true },
    collectedAt: { type: Date, required: true, index: true },
    status: { type: String, enum: ["PENDING_TEST", "ACCEPTED", "REJECTED"], default: "PENDING_TEST", index: true },
}, { timestamps: true });
milkCollectionSchema.index({ supplier: 1, collectedAt: -1 });
exports.MilkCollection = (0, mongoose_1.model)("MilkCollection", milkCollectionSchema);
