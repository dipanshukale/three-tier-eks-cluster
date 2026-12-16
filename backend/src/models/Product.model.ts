import { model, Schema, type InferSchemaType } from "mongoose";

const productSchema = new Schema(
  {
    sku: { type: String, required: true, unique: true, uppercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, index: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    weightOrVolume: { value: { type: Number, required: true, min: 0 }, unit: { type: String, required: true } },
    ingredients: [{ type: String, trim: true }],
    nutritionalInformation: { calories: Number, protein: Number, fat: Number, carbohydrates: Number, servingSize: String },
    storageInstructions: { type: String, required: true },
    shelfLifeDays: { type: Number, required: true, min: 1 },
    images: [{ type: String, trim: true }],
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

productSchema.index({ name: "text", category: "text" });

export type ProductDocument = InferSchemaType<typeof productSchema>;
export const Product = model("Product", productSchema);
