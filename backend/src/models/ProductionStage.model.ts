import { model, Schema, type InferSchemaType } from "mongoose";

const productionStageSchema = new Schema(
  {
    batch: { type: Schema.Types.ObjectId, ref: "ProductionBatch", required: true, index: true },
    stageName: { type: String, required: true },
    sequence: { type: Number, required: true, min: 1 },
    description: String,
    parameters: { type: Schema.Types.Mixed },
    status: { type: String, enum: ["PENDING", "IN_PROGRESS", "COMPLETED", "FAILED"], default: "PENDING" },
    recordedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    startedAt: Date,
    completedAt: Date,
  },
  { timestamps: true },
);

productionStageSchema.index({ batch: 1, sequence: 1 }, { unique: true });

export type ProductionStageDocument = InferSchemaType<typeof productionStageSchema>;
export const ProductionStage = model("ProductionStage", productionStageSchema);
