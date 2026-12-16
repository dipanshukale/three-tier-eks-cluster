import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware.js";
import { requireRoles } from "../middleware/authorize.middleware.js";
import {
  CustomerOrder,
  Inventory,
  MilkCollection,
  Supplier,
  User,
} from "../models/index.js";

export const operationsRouter = Router();

operationsRouter.use(requireAuth);

operationsRouter.get("/dashboard", async (request, response) => {
  const [milk, activeBatches, inventory, pendingOrders, customers, suppliers] = await Promise.all([
    MilkCollection.aggregate([
      { $match: { collectedAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } } },
      { $group: { _id: null, litres: { $sum: "$quantityLitres" }, collections: { $sum: 1 } } },
    ]),
    Inventory.countDocuments({ status: "AVAILABLE" }),
    Inventory.aggregate([{ $match: { status: "AVAILABLE" } }, { $group: { _id: null, quantity: { $sum: "$quantity" } } }]),
    CustomerOrder.countDocuments({ status: { $in: ["PENDING", "CONFIRMED", "PROCESSING"] } }),
    User.countDocuments({ role: "CUSTOMER", isActive: true }),
    Supplier.countDocuments({ status: "ACTIVE" }),
  ]);

  response.status(200).json({
    data: {
      milkCollectedLitres: milk[0]?.litres ?? 0,
      collections: milk[0]?.collections ?? 0,
      activeInventoryLots: activeBatches,
      inventoryQuantity: inventory[0]?.quantity ?? 0,
      pendingOrders,
      customers,
      suppliers,
    },
  });
});

operationsRouter.get("/suppliers", async (_request, response) => {
  const suppliers = await Supplier.find().sort({ name: 1 }).lean();
  response.status(200).json({ data: suppliers.map((item) => ({ ...item, id: String(item._id) })) });
});

operationsRouter.post(
  "/suppliers",
  requireRoles("ADMIN", "FARM_SUPPLIER", "INVENTORY_MANAGER"),
  async (request, response) => {
    const supplier = await Supplier.create(request.body);
    response.status(201).json({ data: { ...supplier.toObject(), id: String(supplier._id) } });
  },
);

operationsRouter.get("/milk", async (_request, response) => {
  const collections = await MilkCollection.find()
    .populate("supplier", "name registrationNumber")
    .populate("collectedBy", "name")
    .sort({ collectedAt: -1 })
    .limit(100)
    .lean();
  response.status(200).json({ data: collections });
});

operationsRouter.post(
  "/milk",
  requireRoles("ADMIN", "FARM_SUPPLIER", "QUALITY_MANAGER"),
  async (request, response) => {
    const supplier = await Supplier.findById(request.body.supplier);
    if (!supplier) {
      response.status(404).json({ error: { code: "SUPPLIER_NOT_FOUND", message: "Supplier was not found." } });
      return;
    }
    if (!request.auth) {
      response.status(401).json({ error: { code: "UNAUTHENTICATED", message: "Authentication is required." } });
      return;
    }
    const sequence = Date.now().toString().slice(-8);
    const collection = await MilkCollection.create({
      ...request.body,
      collectedBy: request.auth.id,
      collectionCode: `MC-${sequence}`,
    });
    response.status(201).json({ data: collection });
  },
);

operationsRouter.get("/inventory", async (_request, response) => {
  const inventory = await Inventory.find().populate("product", "name sku category").sort({ expiryDate: 1 }).lean();
  response.status(200).json({ data: inventory });
});

operationsRouter.get("/orders", async (request, response) => {
  const role = request.auth?.role;
  const filter = role === "CUSTOMER" && request.auth ? { customer: request.auth.id } : {};
  const orders = await CustomerOrder.find(filter).populate("items").sort({ createdAt: -1 }).limit(100).lean();
  response.status(200).json({ data: orders });
});
