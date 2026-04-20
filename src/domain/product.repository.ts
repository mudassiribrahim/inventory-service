import type { Products } from "./product.js";

export interface ProductRepository {
  create(product: Products): Promise<Products>;
  findAll(): Promise<Products[]>;
}
