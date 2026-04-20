import { pool } from "./db.js";
import type { Products } from "../domain/product.js";
import type { ProductRepository } from "../domain/product.repository.js";

export class ProductRepositoryImpl implements ProductRepository {
  async create(product: Products): Promise<Products> {
    const query = `
      INSERT INTO products(id, name, quantity)
      VALUES($1, $2, $3)
      RETURNING *;
    `;

    const values = [product.id, product.name, product.quantity];
    const result = await pool.query(query, values);

    return result.rows[0];
  }

  async findAll(): Promise<Products[]> {
    const result = await pool.query("SELECT * FROM products;");
    return result.rows;
  }
}
