import express from "express";
import { ProductService } from "../application/product.service.js";
import type { Products } from "../domain/product.js";

const router = express.Router();
const service = new ProductService();

router.post("/", async (req, res) => {
  const { id, name, quantity } = req.body;

  const product: Products = { id, name, quantity };

  const result = await service.createProduct(product);

  res.json(result);
});

router.get("/", async (req, res) => {
  res.json(await service.getProducts());
});

export default router;
