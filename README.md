# desi-hip-hop

A digital archive celebrating hip-hop culture, history, artists, music, movements, battles, crews, and iconic moments. Explore the evolution of hip-hop through an interactive platform that connects people, stories, and events across generations.

## Tech stack (fixed)

- Next.js 16 + React 19 + Tailwind CSS 4
- Supabase (database) via `@supabase/supabase-js` — see `src/db/supabase.ts`
- Deployed on Vercel

The stack does not change between phases. New work fits into it.

## Run locally

```bash
git clone https://github.com/Prabhav-sys/desi-hip-hop.git
cd desi-hip-hop
npm install
```

1. Create a Supabase project.
2. In Supabase Dashboard → SQL Editor, run `supabase/schema.sql`
   (creates all 15 tables).
3. Copy `.env.example` to `.env.local` and fill in the two values
   from Supabase Dashboard → Connect.
4. Load the content and start the site:

```bash
npm run db:seed
npm run dev
```

No terminal? Paste `supabase/seed.sql` in the SQL Editor instead —
it loads the same content.

Open http://localhost:3000. `/api/health` should return `{"ok":true}`.

## Deploy on Vercel

1. Add `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`
   in Project → Settings → Environment Variables (Production + Preview).
2. Redeploy from the Deployments tab.
3. Check `/api/health` returns `{"ok":true}`.

## Build plan

- **Phase 1 — Foundation (current):** site structure, Supabase tables,
  seed content, live deployment.
- **Phase 2 — Content:** more artists/stories, battles data, photos.
  Content changes only — edit `src/db/seed.ts` and re-run `db:seed`.
- **Phase 3 — Polish:** favicon, basic tests, CI checks on push.
- **Phase 4 — Growth:** admin page for adding content without code,
  better search, caching.

One phase at a time, one small change per commit.

## Scripts

- `npm run dev` — start locally
- `npm run build` — production build
- `npm run db:seed` — load content into Supabase
- `npm run lint` / `npm run typecheck` — checks
