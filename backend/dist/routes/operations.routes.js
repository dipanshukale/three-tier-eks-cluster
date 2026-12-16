"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.operationsRouter = void 0;
const express_1 = require("express");
const auth_middleware_js_1 = require("../middleware/auth.middleware.js");
const authorize_middleware_js_1 = require("../middleware/authorize.middleware.js");
const index_js_1 = require("../models/index.js");
exports.operationsRouter = (0, express_1.Router)();
exports.operationsRouter.use(auth_middleware_js_1.requireAuth);
exports.operationsRouter.get("/dashboard", async (request, response) => {
    const [milk, activeBatches, inventory, pendingOrders, customers, suppliers] = await Promise.all([
        index_js_1.MilkCollection.aggregate([
            { $match: { collectedAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } } },
            { $group: { _id: null, litres: { $sum: "$quantityLitres" }, collections: { $sum: 1 } } },
        ]),
        index_js_1.Inventory.countDocuments({ status: "AVAILABLE" }),
        index_js_1.Inventory.aggregate([{ $match: { status: "AVAILABLE" } }, { $group: { _id: null, quantity: { $sum: "$quantity" } } }]),
        index_js_1.CustomerOrder.countDocuments({ status: { $in: ["PENDING", "CONFIRMED", "PROCESSING"] } }),
        index_js_1.User.countDocuments({ role: "CUSTOMER", isActive: true }),
        index_js_1.Supplier.countDocuments({ status: "ACTIVE" }),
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
exports.operationsRouter.get("/suppliers", async (_request, response) => {
    const suppliers = await index_js_1.Supplier.find().sort({ name: 1 }).lean();
    response.status(200).json({ data: suppliers.map((item) => ({ ...item, id: String(item._id) })) });
});
exports.operationsRouter.post("/suppliers", (0, authorize_middleware_js_1.requireRoles)("ADMIN", "FARM_SUPPLIER", "INVENTORY_MANAGER"), async (request, response) => {
    const supplier = await index_js_1.Supplier.create(request.body);
    response.status(201).json({ data: { ...supplier.toObject(), id: String(supplier._id) } });
});
exports.operationsRouter.get("/milk", async (_request, response) => {
    const collections = await index_js_1.MilkCollection.find()
        .populate("supplier", "name registrationNumber")
        .populate("collectedBy", "name")
        .sort({ collectedAt: -1 })
        .limit(100)
        .lean();
    response.status(200).json({ data: collections });
});
exports.operationsRouter.post("/milk", (0, authorize_middleware_js_1.requireRoles)("ADMIN", "FARM_SUPPLIER", "QUALITY_MANAGER"), async (request, response) => {
    const supplier = await index_js_1.Supplier.findById(request.body.supplier);
    if (!supplier) {
        response.status(404).json({ error: { code: "SUPPLIER_NOT_FOUND", message: "Supplier was not found." } });
        return;
    }
    if (!request.auth) {
        response.status(401).json({ error: { code: "UNAUTHENTICATED", message: "Authentication is required." } });
        return;
    }
    const sequence = Date.now().toString().slice(-8);
    const collection = await index_js_1.MilkCollection.create({
        ...request.body,
        collectedBy: request.auth.id,
        collectionCode: `MC-${sequence}`,
    });
    response.status(201).json({ data: collection });
});
exports.operationsRouter.get("/inventory", async (_request, response) => {
    const inventory = await index_js_1.Inventory.find().populate("product", "name sku category").sort({ expiryDate: 1 }).lean();
    response.status(200).json({ data: inventory });
});
exports.operationsRouter.get("/orders", async (request, response) => {
    const role = request.auth?.role;
    const filter = role === "CUSTOMER" && request.auth ? { customer: request.auth.id } : {};
    const orders = await index_js_1.CustomerOrder.find(filter).populate("items").sort({ createdAt: -1 }).limit(100).lean();
    response.status(200).json({ data: orders });
});
