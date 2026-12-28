import { getSupabase, selectOne } from "@/db/supabase";
import type { Scene } from "@/db/types";
import { notFound } from "next/navigation";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ScenePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const supabase = getSupabase();
  const scene = await selectOne<Scene>(
    supabase.from("scenes").select("*").eq("slug", slug).maybeSingle()
  );

  if (!scene) return notFound();

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-archive-gray-500 text-xs mb-8">
        <Link href="/" className="hover:text-archive-accent transition-colors">Home</Link>
        <span>/</span>
        <Link href="/scenes" className="hover:text-archive-accent transition-colors">Scenes</Link>
        <span>/</span>
        <span className="text-archive-gray-300">{scene.name}</span>
      </div>

      <div className="max-w-4xl">
        <div className="flex items-baseline gap-4 mb-4">
          {scene.period && (
            <span className="text-archive-accent text-[10px] tracking-[0.3em] uppercase font-mono">
              {scene.period}
            </span>
          )}
          {scene.region && (
            <span className="text-archive-gray-500 text-[10px] tracking-wider uppercase">
              {scene.region}
            </span>
          )}
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-archive-white tracking-tight">
          {scene.name}
        </h1>

        <div className="mt-4 h-px bg-gradient-to-r from-archive-accent/40 via-archive-gray-800 to-transparent" />

        {/* Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          {scene.city && (
            <div className="border border-archive-gray-800 bg-archive-dark p-4">
              <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">City</span>
              <p className="text-archive-white font-semibold mt-1">{scene.city}</p>
            </div>
          )}
          {scene.state && (
            <div className="border border-archive-gray-800 bg-archive-dark p-4">
              <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">State</span>
              <p className="text-archive-white font-semibold mt-1">{scene.state}</p>
            </div>
          )}
          {scene.languages && (
            <div className="border border-archive-gray-800 bg-archive-dark p-4">
              <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">Languages</span>
              <p className="text-archive-white font-semibold mt-1">{scene.languages}</p>
            </div>
          )}
        </div>

        {scene.description && (
          <div className="mt-10">
            <h2 className="text-archive-white text-xl font-bold mb-3">Overview</h2>
            <p className="text-archive-gray-300 text-base leading-relaxed">{scene.description}</p>
          </div>
        )}

        {scene.origin && (
          <div className="mt-10">
            <h2 className="text-archive-white text-xl font-bold mb-3">Origins</h2>
            <p className="text-archive-gray-300 text-base leading-relaxed">{scene.origin}</p>
          </div>
        )}

        {scene.evolution && (
          <div className="mt-10">
            <h2 className="text-archive-white text-xl font-bold mb-3">Evolution</h2>
            <p className="text-archive-gray-300 text-base leading-relaxed">{scene.evolution}</p>
          </div>
        )}

        {scene.key_artists && (
          <div className="mt-10">
            <h2 className="text-archive-white text-xl font-bold mb-3">Key Artists</h2>
            <div className="flex flex-wrap gap-2">
              {scene.key_artists.split(",").map((artist) => (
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

        {scene.key_events && (
          <div className="mt-10">
            <h2 className="text-archive-white text-xl font-bold mb-3">Key Events</h2>
            <p className="text-archive-gray-300 text-base leading-relaxed">{scene.key_events}</p>
          </div>
        )}

        {/* Research note */}
        <div className="mt-16 border border-archive-gray-800 bg-archive-dark p-6">
          <p className="text-archive-gray-500 text-xs leading-relaxed">
            <span className="text-archive-accent font-semibold">RESEARCH NOTE:</span>{" "}
            This scene profile is under continuous development. Information is based on
            available documentation and may be incomplete.
          </p>
        </div>
      </div>
    </div>
  );
}
