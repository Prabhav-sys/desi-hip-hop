import Link from "next/link";
import { getSupabase, selectAll } from "@/db/supabase";
import type { Artist } from "@/db/types";
import { SectionHeader } from "@/components/SectionHeader";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Artists — DHH Archive",
  description: "The comprehensive directory of Indian Hip-Hop artists.",
};

const categories = [
  "ALL",
  "FOUNDATIONAL",
  "PIONEER",
  "SCENE BUILDER",
  "INNOVATOR",
  "MAINSTREAM",
  "NEW GENERATION",
  "UNDERDOCUMENTED",
];

export default async function ArtistsPage() {
  const supabase = getSupabase();
  const allArtists = await selectAll<Artist>(
    supabase.from("artists").select("*").order("documentation_score", { ascending: false })
  );

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
      {/* Header */}
      <div className="mb-12">
        <p className="text-archive-accent text-[10px] tracking-[0.4em] uppercase font-semibold mb-3">
          Database
        </p>
        <h1 className="text-4xl md:text-5xl font-black text-archive-white tracking-tight">
          Artist Directory
        </h1>
        <p className="text-archive-gray-400 text-sm mt-3 max-w-2xl">
          Every significant, documented artist in Indian Hip-Hop history. This
          is not a ranking — it is an archive. Artists are categorized by their
          historical role and documented impact.
        </p>
        <div className="mt-4 h-px bg-gradient-to-r from-archive-accent/40 via-archive-gray-800 to-transparent" />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((cat) => (
          <span
            key={cat}
            className="px-3 py-1.5 border border-archive-gray-700 text-archive-gray-400 text-[10px] tracking-[0.15em] uppercase font-mono cursor-pointer hover:border-archive-accent/40 hover:text-archive-accent transition-all"
          >
            {cat}
          </span>
        ))}
      </div>

      {/* Artist Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {allArtists.map((artist) => (
          <Link
            key={artist.id}
            href={`/artists/${artist.slug}`}
            className="group block border border-archive-gray-800 bg-archive-gray-900 hover:border-archive-accent/30 transition-all p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-archive-gray-800 border border-archive-gray-700 flex items-center justify-center text-archive-accent font-black text-lg">
                {artist.stage_name.charAt(0)}
              </div>
              {artist.category && (
                <span className="text-[9px] tracking-wider uppercase font-mono text-archive-gray-500 border border-archive-gray-700 px-2 py-0.5">
                  {artist.category}
                </span>
              )}
            </div>
            <h3 className="text-archive-white font-bold text-lg group-hover:text-archive-accent transition-colors">
              {artist.stage_name}
            </h3>
            {artist.real_name && (
              <p className="text-archive-gray-500 text-xs mt-0.5">
                {artist.real_name}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2 mt-2 text-archive-gray-500 text-xs">
              {artist.city && <span>{artist.city}</span>}
              {artist.city && artist.active_from && (
                <span className="text-archive-gray-700">·</span>
              )}
              {artist.active_from && (
                <span>Since {artist.active_from}</span>
              )}
            </div>
            {artist.genres && (
              <p className="text-archive-gray-600 text-[11px] mt-2 font-mono">
                {artist.genres}
              </p>
            )}
            {artist.languages && (
              <p className="text-archive-gray-600 text-[10px] mt-1">
                🗣 {artist.languages}
              </p>
            )}

            {/* Documentation Score */}
            <div className="mt-4 pt-3 border-t border-archive-gray-800">
              <div className="flex items-center justify-between">
                <span className="text-[9px] tracking-wider uppercase text-archive-gray-600">
                  Documentation
                </span>
                <span className="text-archive-accent font-mono text-xs">
                  {artist.documentation_score}%
                </span>
              </div>
              <div className="mt-1 h-1 bg-archive-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-archive-accent/60 rounded-full"
                  style={{ width: `${artist.documentation_score}%` }}
                />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Note */}
      <div className="mt-16 border border-archive-gray-800 bg-archive-dark p-6">
        <p className="text-archive-gray-500 text-xs leading-relaxed">
          <span className="text-archive-accent font-semibold">NOTE:</span> This
          directory is continuously expanding. The absence of an artist does not
          imply lesser importance — it may indicate insufficient documentation or
          ongoing research. If you have verifiable information about an
          undocumented artist, please consider contributing.
        </p>
      </div>
    </div>
  );
}
