import type { ProductRepository } from "../../domain/product.repository.js";
import type { Cache } from "../../domain/cache.interface.js";
import type { Products } from "../../domain/product.js";

export class CreateProductHandler {
  constructor(
    private repo: ProductRepository,
    private cache: Cache,
  ) {}

  async execute(product: Products): Promise<Products> {
    const result = await this.repo.create(product);

    // invalidate cache
    await this.cache.del("products:all");

    return result;
  }
}
