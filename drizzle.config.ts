import { defineConfig } from "drizzle-kit";
import "dotenv/config";

// The connection URL comes from the environment (DATABASE_URL in .env.local
// locally). Never hard-code credentials here — the previous
// drizzle.config.json had a plaintext local Postgres password committed to
// git. Rotate that password: it is in the repo history of a public repo.
//
// The fallback below is only so `drizzle-kit generate` (which works offline
// from the schema and never connects) does not crash without a URL.
// `db:push` / `db:migrate` still require a real, reachable DATABASE_URL.
const url =
  process.env.DATABASE_URL ??
  "postgresql://postgres:postgres@127.0.0.1:5432/app_db";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url,
  },
});
