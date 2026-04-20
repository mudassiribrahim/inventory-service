import { ProductRepositoryImpl } from "../infrastructure/product.repository.js";
import { RedisCache } from "../infrastructure/redis.cache.js";

import { GetProductHandler } from "../application/queries/get-product.handler.js";
import { CreateProductHandler } from "../application/commands/create-product.hanlder.js";

// DI (same style, no container yet)
const repo = new ProductRepositoryImpl();
const cache = new RedisCache();

const getProductHandler = new GetProductHandler(repo, cache);
const createProductHandler = new CreateProductHandler(repo, cache);

export const getProducts = async (req: any, res: any) => {
  const data = await getProductHandler.execute();
  res.json(data);
};

export const createProduct = async (req: any, res: any) => {
  const result = await createProductHandler.execute(req.body);
  res.json(result);
};
