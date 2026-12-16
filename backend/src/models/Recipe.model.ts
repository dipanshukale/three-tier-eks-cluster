import { model, Schema, type InferSchemaType } from "mongoose";

const recipeSchema = new Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true },
    name: { type: String, required: true },
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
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
    stages: [{ name: String, description: String, parameters: { type: Schema.Types.Mixed } }],
    requiredQualityChecks: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export type RecipeDocument = InferSchemaType<typeof recipeSchema>;
export const Recipe = model("Recipe", recipeSchema);
