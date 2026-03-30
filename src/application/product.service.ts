import { ProductRepository } from "../infrastructure/product.repository.js";
import type { Products } from "../domain/product.js";

const repository = new ProductRepository();
export class ProductService {
  createProduct(data: Products) {
    return repository.create(data);
  }
  getProducts() {
    return repository.findAll();
  }
}
