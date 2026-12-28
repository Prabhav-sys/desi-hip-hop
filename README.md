# desi-hip-hop

A digital archive celebrating hip-hop culture, history, artists, music, movements, battles, crews, and iconic moments. Explore the evolution of hip-hop through an interactive platform that connects people, stories, and events across generations.

## Stack

- **Next.js 16** (App Router, server components) + React 19 + Tailwind CSS 4
- **Supabase** as the only backend — the app talks to it with
  `@supabase/supabase-js` (`src/db/supabase.ts`). There is no direct
  database connection string anywhere in this project.
- Tables are defined in [`supabase/schema.sql`](supabase/schema.sql);
  row types live in [`src/db/types.ts`](src/db/types.ts);
  content seed data lives in [`src/db/seed.ts`](src/db/seed.ts).

## Quick start (fresh clone → running site)

```bash
git clone https://github.com/Prabhav-sys/desi-hip-hop.git
cd desi-hip-hop
npm install
```

1. **Create a Supabase project** (supabase.com → New project).
2. **Create the tables:** Supabase Dashboard → **SQL Editor** → New query →
   paste the entire contents of [`supabase/schema.sql`](supabase/schema.sql)
   → **Run**. (15 tables are created.)
3. **Configure env vars:** copy the template and fill in your values from
   **Dashboard → Connect** (Project URL + service-role API key):
   ```bash
   cp .env.example .env.local
   ```
   ```ini
   NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
   ```
   (Windows PowerShell: `Copy-Item .env.example .env.local`)
4. **Load the archive content (66 records):**
   ```bash
   npm run db:seed
   ```
5. **Run it:**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000 — `/api/health` should return `{"ok":true}`.

## Going live on Vercel

1. In Vercel → Project → Settings → Environment Variables, add the same
   two variables (`NEXT_PUBLIC_SUPABASE_URL`,
   `SUPABASE_SERVICE_ROLE_KEY`) for **Production + Preview**.
2. Redeploy (Deployments → ⋯ → Redeploy) after adding them.
3. Verify `/api/health` returns `{"ok":true}` and the homepage loads data.

See [DEPLOYMENT.md](DEPLOYMENT.md) for the history of the original
deployment failure this setup replaces.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Local development server |
| `npm run build` | Production build |
| `npm run db:seed` | Load the 66 archive records into Supabase (run `supabase/schema.sql` first on a fresh project) |
| `npm run db:setup` | Alias for `db:seed` |
| `npm run typecheck` / `npm run lint` | Checks |
