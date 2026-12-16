"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Supplier = void 0;
const mongoose_1 = require("mongoose");
const supplierSchema = new mongoose_1.Schema({
    registrationNumber: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    contactName: { type: String, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, lowercase: true, trim: true },
    address: { street: String, city: String, state: String, postalCode: String, country: String },
    status: { type: String, enum: ["ACTIVE", "SUSPENDED", "INACTIVE"], default: "ACTIVE", index: true },
}, { timestamps: true });
exports.Supplier = (0, mongoose_1.model)("Supplier", supplierSchema);
