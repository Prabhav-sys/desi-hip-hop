import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import "dotenv/config";

// One Supabase client for the whole app (server-side only).
// Env vars: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY.
// Created lazily so `next build` works before env vars are set.
let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (client) return client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. " +
        "See .env.example."
    );
  }

  client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}

type QueryResult = {
  data: unknown;
  error: { message: string } | null;
};

/** Run a list query and return rows. Throws if Supabase returns an error. */
export async function selectAll<T>(
  query: PromiseLike<QueryResult>
): Promise<T[]> {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []) as T[];
}

/** Run a single-row query (with .maybeSingle()). Null when not found. */
export async function selectOne<T>(
  query: PromiseLike<QueryResult>
): Promise<T | null> {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data as T | null) ?? null;
}
