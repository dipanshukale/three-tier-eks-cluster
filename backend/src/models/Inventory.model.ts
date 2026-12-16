import { model, Schema, type InferSchemaType } from "mongoose";

const inventorySchema = new Schema(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true, index: true },
    batchCode: { type: String, required: true, unique: true },
    productionBatch: { type: Schema.Types.ObjectId, ref: "ProductionBatch" },
    quantity: { type: Number, required: true, min: 0 },
    reservedQuantity: { type: Number, default: 0, min: 0 },
    unit: { type: String, required: true },
    warehouseLocation: { type: String, required: true, index: true },
    manufacturingDate: { type: Date, required: true },
    expiryDate: { type: Date, required: true, index: true },
    status: { type: String, enum: ["AVAILABLE", "QUARANTINE", "DAMAGED", "EXPIRED", "DEPLETED"], default: "QUARANTINE", index: true },
  },
  { timestamps: true },
);

inventorySchema.index({ product: 1, expiryDate: 1, status: 1 });

export type InventoryDocument = InferSchemaType<typeof inventorySchema>;
export const Inventory = model("Inventory", inventorySchema);
