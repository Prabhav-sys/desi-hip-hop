import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import "dotenv/config";

const databaseUrl = process.env.DATABASE_URL;

// IMPORTANT: do NOT throw here at import time.
//
// `next build` imports every route module (e.g. /api/health) during
// "Collecting page data". If this module threw when DATABASE_URL was unset,
// the whole Vercel build failed with:
//   Error: DATABASE_URL is required
//   Error: Failed to collect page data for /api/health
//   Error: Command "npm run build" exited with 1
// even though every page is `force-dynamic` and no query runs at build time.
//
// `pg.Pool` is lazy: it only opens a connection on the first query. So it is
// safe to construct the pool without a URL — a missing/unreachable database
// then fails per-request (handled by /api/health and app/error.tsx) instead
// of taking down the entire deployment at build time.
if (!databaseUrl) {
  console.error(
    "[db] DATABASE_URL is not set. Database-backed pages will fail until " +
      "it is configured (locally in .env.local, on Vercel in Project " +
      "Settings → Environment Variables). See .env.example."
  );
}

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

export const pool =
  globalForDb.__arenaNextJsPostgresqlPool ??
  new Pool({
    connectionString: databaseUrl,
    // On Vercel each serverless instance gets its own pool. A small max
    // avoids exhausting Supabase pooler connections under concurrency.
    max: process.env.NODE_ENV === "production" ? 1 : 10,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}

export const db = drizzle(pool);
