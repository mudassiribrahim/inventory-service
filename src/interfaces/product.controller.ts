import express from "express";
import { ProductService } from "../application/product.service.js";

const router = express.Router();
const service = new ProductService();

router.post("/", (req, res) => {
  const product = service.createProduct(req.body);
  res.json(product);
});

router.get("/", (req, res) => {
  res.json(service.getProducts());
});

export default router;
