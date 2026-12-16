import { model, Schema, type InferSchemaType } from "mongoose";

export const userRoles = [
  "CUSTOMER",
  "FARM_SUPPLIER",
  "PRODUCTION_MANAGER",
  "QUALITY_MANAGER",
  "INVENTORY_MANAGER",
  "DISTRIBUTOR",
  "ADMIN",
] as const;

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, lowercase: true, trim: true, unique: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: userRoles, default: "CUSTOMER", required: true, index: true },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } },
);

userSchema.index({ role: 1, isActive: 1 });

export type UserDocument = InferSchemaType<typeof userSchema>;
export const User = model("User", userSchema);
