# desi-hip-hop

A digital archive celebrating hip-hop culture, history, artists, music, movements, battles, crews, and iconic moments. Explore the evolution of hip-hop through an interactive platform that connects people, stories, and events across generations.

## Quick start (fresh clone → running site)

The database is **Supabase** (hosted PostgreSQL). All database code lives in
`src/db/` (`schema.ts`, `seed.ts`, `index.ts`) with migrations in `drizzle/`.

```bash
git clone https://github.com/Prabhav-sys/desi-hip-hop.git
cd desi-hip-hop
npm install
```

1. **Create a Supabase project** (supabase.com → New project). Save the
   database password you set — you will need it in the connection string.
2. **Copy the template env file and fill in your connection string:**
   ```bash
   cp .env.example .env.local
   ```
   In `.env.local`, set `DATABASE_URL` to your project's **Transaction
   pooler** URI (Supabase Dashboard → Connect → port 6543), with your
   password filled in and `?pgbouncer=true` at the end, e.g.:
   ```
   DATABASE_URL=postgresql://postgres.<project-ref>:<password>@aws-0-<region>.pooler.supabase.com:6543/postgres?pgbouncer=true
   ```
   (Windows PowerShell: `Copy-Item .env.example .env.local`)
3. **Create the tables and load the archive content (66 records):**
   ```bash
   npm run db:setup
   ```
   This runs the migration (`drizzle/0000_init.sql`, 15 tables) and then
   seeds artists, scenes, movements, timeline, songs, albums, labels,
   beefs, crews, creators and stories.
4. **Run it:**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000 — `/api/health` should return `{"ok":true}`.

## Going live on Vercel

1. Set the **same** `DATABASE_URL` in Vercel: Project → Settings →
   Environment Variables (Production + Preview). Never use a
   `127.0.0.1` connection string on Vercel.
2. Redeploy (Deployments → ⋯ → Redeploy) after adding the variable.

See [DEPLOYMENT.md](DEPLOYMENT.md) for the full diagnosis of the original
deployment failure and the complete checklist.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Local development server |
| `npm run build` | Production build |
| `npm run db:setup` | Create tables (migrate) + seed content — use on a fresh database |
| `npm run db:migrate` | Apply migrations only |
| `npm run db:seed` | Seed content only (tables must already exist) |
| `npm run db:generate` | Generate a new migration after editing `src/db/schema.ts` |
| `npm run typecheck` / `npm run lint` | Checks |
