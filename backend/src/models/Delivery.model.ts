import { model, Schema, type InferSchemaType } from "mongoose";

const deliverySchema = new Schema(
  {
    order: { type: Schema.Types.ObjectId, ref: "CustomerOrder", required: true, unique: true },
    assignedTo: { type: Schema.Types.ObjectId, ref: "User" },
    status: { type: String, enum: ["ASSIGNED", "PICKED_UP", "IN_TRANSIT", "DELIVERED", "FAILED"], default: "ASSIGNED", index: true },
    trackingCode: { type: String, required: true, unique: true },
    estimatedDeliveryAt: Date,
    deliveredAt: Date,
  },
  { timestamps: true },
);

export type DeliveryDocument = InferSchemaType<typeof deliverySchema>;
export const Delivery = model("Delivery", deliverySchema);
