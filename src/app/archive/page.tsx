import { getSupabase, selectAll } from "@/db/supabase";
import type { Story, Crew, Creator } from "@/db/types";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Archive — DHH Archive",
  description: "The digital archive — stories, crews, collectives, and media creators of Indian Hip-Hop.",
};

export default async function ArchivePage() {
  const supabase = getSupabase();
  const [allStories, allCrews, allCreators] = await Promise.all([
    selectAll<Story>(supabase.from("stories").select("*")),
    selectAll<Crew>(supabase.from("crews").select("*")),
    selectAll<Creator>(supabase.from("creators").select("*")),
  ]);

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
      <div className="mb-12">
        <p className="text-archive-accent text-[10px] tracking-[0.4em] uppercase font-semibold mb-3">
          The Archive
        </p>
        <h1 className="text-4xl md:text-5xl font-black text-archive-white tracking-tight">
          Archive &amp; Stories
        </h1>
        <p className="text-archive-gray-400 text-sm mt-3 max-w-2xl">
          Featured stories, crews &amp; collectives, media creators, and
          archival material documenting the history of Indian Hip-Hop.
        </p>
        <div className="mt-4 h-px bg-gradient-to-r from-archive-accent/40 via-archive-gray-800 to-transparent" />
      </div>

      {/* Stories */}
      <section className="mb-20">
        <SectionHeader label="Featured" title="Stories" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {allStories.map((story) => (
            <Link
              key={story.id}
              href={`/archive/${story.slug}`}
              className="group block border border-archive-gray-800 bg-archive-dark hover:border-archive-accent/30 transition-all p-8"
            >
              {story.era && (
                <span className="text-archive-accent text-[10px] tracking-[0.3em] uppercase font-mono">
                  {story.era}
                </span>
              )}
              <h3 className="text-archive-white text-xl md:text-2xl font-bold mt-2 group-hover:text-archive-accent transition-colors leading-tight">
                {story.title}
              </h3>
              {story.subtitle && (
                <p className="text-archive-gray-400 text-sm mt-3 leading-relaxed">
                  {story.subtitle}
                </p>
              )}
              <span className="inline-block mt-4 text-archive-gray-500 group-hover:text-archive-accent text-[11px] tracking-wider uppercase transition-colors">
                Read story →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Crews */}
      <section className="mb-20">
        <SectionHeader label="Collectives" title="Crews &amp; Collectives" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allCrews.map((crew) => (
            <div
              key={crew.id}
              className="border border-archive-gray-800 bg-archive-dark p-6 hover:border-archive-gray-700 transition-colors"
            >
              <div className="flex items-baseline justify-between mb-2">
                {crew.founded && (
                  <span className="text-archive-accent font-mono text-xs">
                    {crew.founded}
                  </span>
                )}
                {crew.status && (
                  <span className={`text-[10px] tracking-wider uppercase font-mono ${crew.status === "Active" ? "text-archive-green" : "text-archive-gray-500"}`}>
                    {crew.status}
                  </span>
                )}
              </div>
              <h3 className="text-archive-white font-bold text-lg">{crew.name}</h3>
              {crew.city && (
                <p className="text-archive-gray-500 text-xs mt-1">📍 {crew.city}</p>
              )}
              {crew.description && (
                <p className="text-archive-gray-400 text-sm mt-3 leading-relaxed">
                  {crew.description}
                </p>
              )}
              {crew.members && (
                <div className="mt-3 pt-3 border-t border-archive-gray-800">
                  <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">
                    Members:
                  </span>
                  <p className="text-archive-gray-400 text-xs mt-1">{crew.members}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Creators */}
      <section className="mb-20">
        <SectionHeader label="Media" title="Creators &amp; Documentarians" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allCreators.map((creator) => (
            <div
              key={creator.id}
              className="border border-archive-gray-800 bg-archive-dark p-6 hover:border-archive-gray-700 transition-colors"
            >
              <h3 className="text-archive-white font-bold text-lg">{creator.name}</h3>
              {creator.platform && (
                <p className="text-archive-gray-500 text-xs mt-1">{creator.platform}</p>
              )}
              {creator.focus && (
                <p className="text-archive-gray-400 text-sm mt-3 leading-relaxed">
                  {creator.focus}
                </p>
              )}
              {creator.description && (
                <p className="text-archive-gray-400 text-sm mt-2 leading-relaxed">
                  {creator.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Underdocumented History */}
      <section className="border border-archive-accent/20 bg-archive-dark p-8 md:p-12">
        <h2 className="text-archive-accent text-[11px] tracking-[0.3em] uppercase font-semibold mb-3">
          What We&apos;re at Risk of Losing
        </h2>
        <h3 className="text-archive-white text-2xl md:text-3xl font-bold tracking-tight mb-4">
          Underdocumented History
        </h3>
        <p className="text-archive-gray-400 text-base leading-relaxed max-w-3xl mb-6">
          Some of the most important parts of Indian Hip-Hop history are at risk
          of being lost — deleted videos, defunct websites, forgotten artists,
          undocumented crews, old event footage, and regional scenes that never
          received proper documentation.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {[
            "Deleted interviews",
            "Old forum discussions",
            "Old magazine articles",
            "Event posters & flyers",
            "Old mixtapes",
            "Deleted YouTube videos",
            "Old MySpace content",
            "Regional scene archives",
            "Early YouTube channels",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 text-archive-gray-400 text-sm border border-archive-gray-800 px-3 py-2"
            >
              <span className="text-archive-accent text-xs">⚠</span>
              {item}
            </div>
          ))}
        </div>
        <p className="text-archive-gray-500 text-xs mt-6">
          If you have archival material or knowledge of underdocumented history,
          consider contributing to the archive.
        </p>
      </section>
    </div>
  );
}
