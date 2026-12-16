import { model, Schema, type InferSchemaType } from "mongoose";

const inventoryTransactionSchema = new Schema(
  {
    inventory: { type: Schema.Types.ObjectId, ref: "Inventory", required: true, index: true },
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true, index: true },
    transactionType: { type: String, enum: ["RECEIPT", "RESERVATION", "ALLOCATION", "ADJUSTMENT", "DAMAGE", "EXPIRY", "SALE"], required: true },
    quantityDelta: { type: Number, required: true },
    unit: { type: String, required: true },
    balanceAfter: { type: Number, required: true, min: 0 },
    reason: { type: String, required: true },
    referenceType: String,
    referenceId: Schema.Types.ObjectId,
    performedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true },
);

inventoryTransactionSchema.index({ inventory: 1, createdAt: -1 });

export type InventoryTransactionDocument = InferSchemaType<typeof inventoryTransactionSchema>;
export const InventoryTransaction = model("InventoryTransaction", inventoryTransactionSchema);
