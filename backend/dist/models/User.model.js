"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = exports.userRoles = void 0;
const mongoose_1 = require("mongoose");
exports.userRoles = [
    "CUSTOMER",
    "FARM_SUPPLIER",
    "PRODUCTION_MANAGER",
    "QUALITY_MANAGER",
    "INVENTORY_MANAGER",
    "DISTRIBUTOR",
    "ADMIN",
];
const userSchema = new mongoose_1.Schema({
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, lowercase: true, trim: true, unique: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: exports.userRoles, default: "CUSTOMER", required: true, index: true },
    isActive: { type: Boolean, default: true, index: true },
}, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } });
userSchema.index({ role: 1, isActive: 1 });
exports.User = (0, mongoose_1.model)("User", userSchema);
