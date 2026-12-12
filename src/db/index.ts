import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const globalForDb = globalThis as typeof globalThis & {
  __sarkariSevaPostgresPool?: Pool;
};

let database: ReturnType<typeof drizzle> | undefined;

export function getDb() {
  if (database) return database;

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error("DATABASE_URL is not configured");

  const pool = globalForDb.__sarkariSevaPostgresPool ?? new Pool({ connectionString: databaseUrl });
  if (process.env.NODE_ENV !== "production") {
    globalForDb.__sarkariSevaPostgresPool = pool;
  }

  database = drizzle(pool);
  return database;
}
