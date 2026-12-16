import { Router } from "express";
import { Product } from "../models/index.js";

export const catalogRouter = Router();

catalogRouter.get("/products", async (_request, response) => {
  const products = await Product.find({ isActive: true })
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
