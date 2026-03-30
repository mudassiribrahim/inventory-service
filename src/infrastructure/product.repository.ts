import type { Products } from "../domain/product.js";

const products: Products[] = [];

export class ProductRepository {
  create(product: Products): Products {
    products.push(product);
    return product;
  }

  findAll() {
    return products;
  }
}
