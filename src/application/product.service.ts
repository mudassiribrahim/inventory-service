import type { ProductRepository } from "../domain/product.repository.js";
import type { Cache } from "../domain/cache.interface.js";
import type { Products } from "../domain/product.js";

export class ProductService {
  constructor(
    private repo: ProductRepository,
    private cache: Cache,
  ) {}

  async getAllProducts(): Promise<Products[]> {
    const cacheKey = "products:all";

    const cached = await this.cache.get(cacheKey);

    if (cached) {
      console.log("Serving from Cache ⚡");
      return JSON.parse(cached);
    }

    console.log("Fetching from DB 🐢");

    const products = await this.repo.findAll();

    await this.cache.set(cacheKey, JSON.stringify(products), 60);

    return products;
  }

  async createProduct(product: Products): Promise<Products> {
    const result = await this.repo.create(product);

    // invalidate cache
    await this.cache.del("products:all");

    return result;
  }
}
