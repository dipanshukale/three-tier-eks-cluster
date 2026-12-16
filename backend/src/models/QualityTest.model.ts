import { model, Schema, type InferSchemaType } from "mongoose";

const qualityCheckSchema = new Schema(
  {
    name: { type: String, required: true },
    result: { type: Schema.Types.Mixed, required: true },
    unit: String,
    minimum: Number,
    maximum: Number,
    passed: { type: Boolean, required: true },
  },
  { _id: false },
);

const qualityTestSchema = new Schema(
  {
    targetType: { type: String, enum: ["MILK_COLLECTION", "INVENTORY_LOT", "PRODUCTION_BATCH"], required: true },
    targetId: { type: Schema.Types.ObjectId, required: true, index: true },
    templateCode: { type: String, required: true },
    testedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    testedAt: { type: Date, required: true, default: Date.now },
    checks: { type: [qualityCheckSchema], required: true },
    disposition: { type: String, enum: ["PENDING", "APPROVED", "REJECTED"], default: "PENDING", index: true },
    reportUrls: [{ type: String, trim: true }],
    reviewNotes: String,
  },
  { timestamps: true },
);

qualityTestSchema.index({ targetType: 1, targetId: 1, testedAt: -1 });

export type QualityTestDocument = InferSchemaType<typeof qualityTestSchema>;
export const QualityTest = model("QualityTest", qualityTestSchema);
