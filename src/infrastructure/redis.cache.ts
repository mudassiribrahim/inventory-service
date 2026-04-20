import { createClient } from "redis";
import type { Cache } from "../domain/cache.interface.js";

const client = createClient({
  url: "redis://localhost:6379",
});

client.on("error", (err) => {
  console.error("Redis Error ❌", err);
});

await client.connect();

console.log("Redis Connected ✅");

export class RedisCache implements Cache {
  async get(key: string) {
    return await client.get(key);
  }

  async set(key: string, value: string, ttl?: number) {
    if (ttl) {
      await client.set(key, value, { EX: ttl });
    } else {
      await client.set(key, value);
    }
  }

  async del(key: string) {
    await client.del(key);
  }
}
