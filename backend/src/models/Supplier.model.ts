import { model, Schema, type InferSchemaType } from "mongoose";

const supplierSchema = new Schema(
  {
    registrationNumber: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    contactName: { type: String, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, lowercase: true, trim: true },
    address: { street: String, city: String, state: String, postalCode: String, country: String },
    status: { type: String, enum: ["ACTIVE", "SUSPENDED", "INACTIVE"], default: "ACTIVE", index: true },
  },
  { timestamps: true },
);

export type SupplierDocument = InferSchemaType<typeof supplierSchema>;
export const Supplier = model("Supplier", supplierSchema);
