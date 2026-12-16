"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QualityTest = void 0;
const mongoose_1 = require("mongoose");
const qualityCheckSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    result: { type: mongoose_1.Schema.Types.Mixed, required: true },
    unit: String,
    minimum: Number,
    maximum: Number,
    passed: { type: Boolean, required: true },
}, { _id: false });
const qualityTestSchema = new mongoose_1.Schema({
    targetType: { type: String, enum: ["MILK_COLLECTION", "INVENTORY_LOT", "PRODUCTION_BATCH"], required: true },
    targetId: { type: mongoose_1.Schema.Types.ObjectId, required: true, index: true },
    templateCode: { type: String, required: true },
    testedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    testedAt: { type: Date, required: true, default: Date.now },
    checks: { type: [qualityCheckSchema], required: true },
    disposition: { type: String, enum: ["PENDING", "APPROVED", "REJECTED"], default: "PENDING", index: true },
    reportUrls: [{ type: String, trim: true }],
    reviewNotes: String,
}, { timestamps: true });
qualityTestSchema.index({ targetType: 1, targetId: 1, testedAt: -1 });
exports.QualityTest = (0, mongoose_1.model)("QualityTest", qualityTestSchema);
