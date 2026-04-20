import express from "express";
import { getProducts, createProduct } from "./interfaces/product.controller.js";

const app = express();

app.use(express.json());

app.get("/products", getProducts);
app.post("/products", createProduct);

app.listen(3000, () => {
  console.log("Server running on port 3000 🚀");
});
