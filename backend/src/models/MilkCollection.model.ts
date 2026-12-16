import { model, Schema, type InferSchemaType } from "mongoose";

const milkCollectionSchema = new Schema(
  {
    collectionCode: { type: String, required: true, unique: true },
    supplier: { type: Schema.Types.ObjectId, ref: "Supplier", required: true, index: true },
    collectedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    quantityLitres: { type: Number, required: true, min: 0.01 },
    fatPercentage: { type: Number, required: true, min: 0, max: 100 },
    snfPercentage: { type: Number, required: true, min: 0, max: 100 },
    temperatureCelsius: { type: Number, required: true },
    collectedAt: { type: Date, required: true, index: true },
    status: { type: String, enum: ["PENDING_TEST", "ACCEPTED", "REJECTED"], default: "PENDING_TEST", index: true },
  },
  { timestamps: true },
);

milkCollectionSchema.index({ supplier: 1, collectedAt: -1 });

export type MilkCollectionDocument = InferSchemaType<typeof milkCollectionSchema>;
export const MilkCollection = model("MilkCollection", milkCollectionSchema);
