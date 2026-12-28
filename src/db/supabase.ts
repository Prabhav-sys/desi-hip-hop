import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import "dotenv/config";

// Single Supabase client for all server-side data access.
//
// There is deliberately NO database connection string in this codebase
// anymore: every query goes through the Supabase JS client (PostgREST)
// using the project URL + service-role key from the environment:
//   NEXT_PUBLIC_SUPABASE_URL        e.g. https://<project-ref>.supabase.co
//   SUPABASE_SERVICE_ROLE_KEY       server-only key (Dashboard → Settings → API)
//
// The client is created lazily on first use (not at import time) so that
// `next build` can collect page data even before the env vars are set —
// the original deployment failure was an import-time throw doing exactly
// that. Missing env vars now fail per-request, where /api/health and
// app/error.tsx handle them gracefully.

let cachedClient: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (cachedClient) return cachedClient;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      "Supabase env vars are not set. Locally: copy .env.example to " +
        ".env.local and fill in NEXT_PUBLIC_SUPABASE_URL + " +
        "SUPABASE_SERVICE_ROLE_KEY. On Vercel: Project Settings → " +
        "Environment Variables (same two names), then redeploy."
    );
  }

  cachedClient = createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return cachedClient;
}

type QueryResult = {
  data: unknown;
  error: { message: string } | null;
};

/** Run a list query; throw on Supabase error (caught by app/error.tsx). */
export async function selectAll<T>(
  query: PromiseLike<QueryResult>
): Promise<T[]> {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []) as T[];
}

/** Run a single-row query (with .maybeSingle()); null when no row matches. */
export async function selectOne<T>(
  query: PromiseLike<QueryResult>
): Promise<T | null> {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data as T | null) ?? null;
}
