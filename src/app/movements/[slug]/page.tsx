import { getSupabase, selectOne } from "@/db/supabase";
import type { Movement } from "@/db/types";
import { notFound } from "next/navigation";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function MovementPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const supabase = getSupabase();
  const movement = await selectOne<Movement>(
    supabase.from("movements").select("*").eq("slug", slug).maybeSingle()
  );

  if (!movement) return notFound();

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
      <div className="flex items-center gap-2 text-archive-gray-500 text-xs mb-8">
        <Link href="/" className="hover:text-archive-accent transition-colors">Home</Link>
        <span>/</span>
        <Link href="/movements" className="hover:text-archive-accent transition-colors">Movements</Link>
        <span>/</span>
        <span className="text-archive-gray-300">{movement.name}</span>
      </div>

      <div className="max-w-4xl">
        <div className="flex items-baseline gap-4 mb-4">
          {movement.period && (
            <span className="text-archive-accent text-xs tracking-[0.3em] uppercase font-mono">
              {movement.period}
            </span>
          )}
          {movement.region && (
            <span className="text-archive-gray-500 text-xs">
              📍 {movement.region}
            </span>
          )}
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-archive-white tracking-tight">
          {movement.name}
        </h1>

        <div className="mt-4 h-px bg-gradient-to-r from-archive-accent/40 via-archive-gray-800 to-transparent" />

        {movement.description && (
          <div className="mt-10">
            <h2 className="text-archive-white text-xl font-bold mb-3">Overview</h2>
            <p className="text-archive-gray-300 text-base leading-relaxed">{movement.description}</p>
          </div>
        )}

        {movement.origin && (
          <div className="mt-10">
            <h2 className="text-archive-white text-xl font-bold mb-3">Origins</h2>
            <p className="text-archive-gray-300 text-base leading-relaxed">{movement.origin}</p>
          </div>
        )}

        {movement.social_context && (
          <div className="mt-10">
            <h2 className="text-archive-white text-xl font-bold mb-3">Social Context</h2>
            <p className="text-archive-gray-300 text-base leading-relaxed">{movement.social_context}</p>
          </div>
        )}

        {movement.impact && (
          <div className="mt-10">
            <h2 className="text-archive-white text-xl font-bold mb-3">Impact</h2>
            <p className="text-archive-gray-300 text-base leading-relaxed">{movement.impact}</p>
          </div>
        )}

        {movement.key_artists && (
          <div className="mt-10">
            <h2 className="text-archive-white text-xl font-bold mb-3">Key Artists</h2>
            <div className="flex flex-wrap gap-2">
              {movement.key_artists.split(",").map((artist) => (
                <span
                  key={artist.trim()}
                  className="px-3 py-1.5 border border-archive-gray-700 text-archive-gray-300 text-xs"
                >
                  {artist.trim()}
                </span>
              ))}
            </div>
          </div>
        )}

        {movement.key_events && (
          <div className="mt-10">
            <h2 className="text-archive-white text-xl font-bold mb-3">Key Events</h2>
            <p className="text-archive-gray-300 text-base leading-relaxed">{movement.key_events}</p>
          </div>
        )}

        <div className="mt-16 border border-archive-gray-800 bg-archive-dark p-6">
          <p className="text-archive-gray-500 text-xs leading-relaxed">
            <span className="text-archive-accent font-semibold">RESEARCH NOTE:</span>{" "}
            This movement profile is based on documented sources. Interpretations of cultural
            movements are inherently complex and may not capture all perspectives.
          </p>
        </div>
      </div>
    </div>
  );
}
