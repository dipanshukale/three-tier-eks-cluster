"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.catalogRouter = void 0;
const express_1 = require("express");
const index_js_1 = require("../models/index.js");
exports.catalogRouter = (0, express_1.Router)();
exports.catalogRouter.get("/products", async (_request, response) => {
    const products = await index_js_1.Product.find({ isActive: true })
        .select("sku name category description price weightOrVolume images")
        .sort({ name: 1 })
        .lean();
    response.status(200).json({
        data: products.map((product) => ({
            id: String(product._id),
            sku: product.sku,
            name: product.name,
            category: product.category,
            description: product.description,
            price: product.price,
            weightOrVolume: product.weightOrVolume,
            images: product.images,
        })),
    });
});
