import { Pool } from "pg";
import type { Products } from "../domain/product.js";
import { pool } from "../infrastructure/db.js";

export class ProductRepository {
  async create(product: Products): Promise<Products> {
    const query = `
  INSERT INTO products(id,name,quantity)
  VALUES($1, $2, $3)
  RETURNING *;
  `;
    const values = [product.id, product.name, product.quantity];
    const result = await pool.query(query, values);

    return result.rows[0];
  }

  async findAll() {
    const query = `
      SELECT * FROM products;
    `;
    const result = await pool.query(query);
    return result.rows;
  }
}
