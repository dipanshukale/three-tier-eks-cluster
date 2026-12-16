import { model, Schema, type InferSchemaType } from "mongoose";

const orderItemSchema = new Schema(
  {
    order: { type: Schema.Types.ObjectId, ref: "CustomerOrder" },
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true, index: true },
    inventoryLots: [{
      inventory: { type: Schema.Types.ObjectId, ref: "Inventory", required: true },
      quantity: { type: Number, required: true, min: 0 },
    }],
    quantity: { type: Number, required: true, min: 0.01 },
    unitPrice: { type: Number, required: true, min: 0 },
    lineTotal: { type: Number, required: true, min: 0 },
  },
  { timestamps: true },
);

export type OrderItemDocument = InferSchemaType<typeof orderItemSchema>;
export const OrderItem = model("OrderItem", orderItemSchema);
