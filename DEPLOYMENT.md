# Why the site would not go live — diagnosis & deployment checklist

> **Update (Supabase-only migration):** the data layer has been migrated
> from Drizzle/`pg` to `@supabase/supabase-js`. There is no
> `DATABASE_URL` anymore — the app uses `NEXT_PUBLIC_SUPABASE_URL` +
> `SUPABASE_SERVICE_ROLE_KEY` (see `.env.example`). Tables are created by
> running `supabase/schema.sql` in the Supabase SQL Editor, content is
> loaded with `npm run db:seed`. The `DATABASE_URL` steps below are kept
> only as the historical record of the original failure; follow
> `README.md` for the current setup.

## TL;DR

The code itself compiles, type-checks and lints fine. The site failed to
deploy for **infrastructure / configuration reasons, not code reasons**:

1. **The main Vercel project has no `DATABASE_URL`.**
   `desi-hip-hop` (prj_ePZ5apn3WMuhrunKmXGbdENVg14J) → env vars: *none*.
   Its only deployment (`dpl_341a6CNbwR6ki3cpjF3AhZBsFWJs`) is in state
   **ERROR** with this exact build log:

   ```
   Error: DATABASE_URL is required
   Error: Failed to collect page data for /api/health
   Error: Command "npm run build" exited with 1
   ```

   `src/db/index.ts` used to `throw` that error at **import time**, and
   Next.js imports every route module while collecting page data — so the
   build died before a single page was served. **Fixed** in
   `src/db/index.ts` (pool is now lazy; a missing DB fails per-request,
   not at build time) and `npm run build` now passes with no
   `DATABASE_URL` set. Reproduced locally before/after the fix.

2. **You have TWO Vercel projects deploying the same repo.**
   - `desi-hip-hop` — no env vars → build **ERROR** (above). This is
     presumably the URL you have been opening.
   - `desi-hip-hop-cgtj` — has `DATABASE_URL` (production + preview) →
     build **READY**.
   Both auto-deploy on every push to `main`. Keep **one** (recommend
   `desi-hip-hop` for the clean URL), move the env var to it, then delete
   the other project on Vercel so pushes stop double-deploying.

3. **Both Supabase projects are paused (`INACTIVE`).**
   `prabhat-portfolio` (`hcfohvdwmgjhcrguuuko`, ap-south-1) and
   `Pacific-bots` (`wrwupjiabeymjexqicnq`, ap-northeast-1) both report
   INACTIVE, and database queries against either return
   *"Database is possibly not accessible at the moment"*.
   Every page is `force-dynamic` and runs unguarded DB queries, so with
   the DB paused **every page 500s at runtime** even when the build
   passes (`/api/health` → `{"ok":false}`). Restore the project you want
   (Supabase → project → Restore / unpause) and wait until it is ACTIVE
   before expecting the site to serve data.

4. **The database tables were never created.**
   There was no `drizzle/` migration folder and no db scripts in
   `package.json`, and `src/db/seed.ts` only inserts rows — it assumes
   the tables already exist. On a fresh/paused-and-restored database the
   first query fails with *relation "artists" does not exist*.
   **Fixed:** `drizzle/0000_init.sql` (all 15 tables) is now generated
   and committed, plus `db:generate` / `db:migrate` / `db:push` /
   `db:seed` scripts. An `app/error.tsx` boundary was also added so a
   DB failure shows a readable page instead of a bare Next.js 500.

### Smaller issues also fixed

- `.gitignore` contained an unresolved merge conflict
  (`<<<<<<< HEAD` … `=======` … `>>>>>>> 26d2a6f…`). Resolved.
- `drizzle.config.json` contained a **hard-coded local Postgres password
  committed to this public repo**. Replaced by `drizzle.config.ts` reading
  `DATABASE_URL` from the environment + a new `.env.example`.
  ⚠️ **Rotate that password** (and any DB password you reused it for) —
  it remains visible in git history. In Supabase: Settings → Database →
  Reset database password.
- Pre-existing, non-blocking lint warning: custom font `<link>` in
  `src/app/layout.tsx` (`@next/next/no-page-custom-font`). Cosmetic only.

## Deploy checklist (do these in order)

### 1. Supabase — restore + create tables + seed

1. Supabase Dashboard → open the project you want for this site →
   **Restore project** if it shows paused/Inactive. Wait for ACTIVE.
2. Create the tables — pick one:
   - **Option A (no local setup):** SQL Editor → paste the contents of
     `drizzle/0000_init.sql` → Run.
   - **Option B (local CLI):** `cp .env.example .env.local`, fill in the
     **Transaction pooler** URI (Dashboard → Connect → Transaction
     pooler, port 6543, append `?pgbouncer=true`), then:
     ```bash
     npm install
     npm run db:migrate   # creates all 15 tables
     npm run db:seed      # inserts the archive content
     ```
   (`db:seed` assumes a fresh database — songs/albums reference artist
   IDs 1, 2, 4, … from the seed order.)

### 2. Vercel — one project, env var, redeploy

1. Delete the duplicate Vercel project (see #2 above) so only one
   project deploys this repo.
2. On the project you keep: **Settings → Environment Variables** →
   `DATABASE_URL` = the same Transaction-pooler URI from step 1,
   targets **Production** and **Preview**. (Never use the
   `127.0.0.1:5432` local URI on Vercel — there is no database there.)
3. Merge this fix branch into `main` (or push to `main`) to trigger a
   production deployment, or use **Deployments → ⋯ → Redeploy**.

### 3. Verify

- `GET /api/health` → `{"ok":true}` (500/`{"ok":false}` = DB unreachable)
- Homepage and `/artists` load with real data
- Vercel → Project → Logs shows no `ECONNREFUSED` / `relation … does not exist`

## Local development

```bash
cp .env.example .env.local   # fill in DATABASE_URL
npm install
npm run db:migrate && npm run db:seed   # once, against your local/Supabase DB
npm run dev
```
