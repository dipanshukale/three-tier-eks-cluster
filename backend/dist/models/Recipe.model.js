"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Recipe = void 0;
const mongoose_1 = require("mongoose");
const recipeSchema = new mongoose_1.Schema({
    code: { type: String, required: true, unique: true, uppercase: true },
    name: { type: String, required: true },
    product: { type: mongoose_1.Schema.Types.ObjectId, ref: "Product", required: true },
    inputRequirements: [{
            materialType: { type: String, enum: ["MILK", "INGREDIENT", "MATERIAL"], required: true },
            quantity: { type: Number, required: true, min: 0 },
            unit: { type: String, required: true },
        }],
    yieldModel: {
        expectedRatio: { type: Number, required: true, min: 0 },
        unit: { type: String, required: true },
        variancePercent: { type: Number, required: true, min: 0 },
    },
    stages: [{ name: String, description: String, parameters: { type: mongoose_1.Schema.Types.Mixed } }],
    requiredQualityChecks: [{ type: String }],
    isActive: { type: Boolean, default: true },
}, { timestamps: true });
exports.Recipe = (0, mongoose_1.model)("Recipe", recipeSchema);
