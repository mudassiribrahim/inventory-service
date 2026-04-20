import type { ProductRepository } from "../../domain/product.repository.js";
import type { Cache } from "../../domain/cache.interface.js";
import type { Products } from "../../domain/product.js";

export class GetProductHandler {
  constructor(
    private repo: ProductRepository,
    private cache: Cache,
  ) {}

  async execute(): Promise<Products[]> {
    const cacheKey = "products:all";

    const cached = await this.cache.get(cacheKey);

    if (cached) {
      console.log("Serving from Cache ⚡");
      return JSON.parse(cached);
    }

    console.log("Fetching from DB 🐢");
    const result = await this.repo.findAll();
    await this.cache.set(cacheKey, JSON.stringify(result));
    return result;
  }
}
