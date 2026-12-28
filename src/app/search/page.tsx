import { getSupabase, selectAll } from "@/db/supabase";
import type { Artist, Song, Album, Scene, Movement, Beef, Label, TimelineEvent } from "@/db/types";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Search — DHH Archive",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.trim() || "";

  if (!query) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
        <h1 className="text-4xl md:text-5xl font-black text-archive-white tracking-tight mb-6">
          Search the Archive
        </h1>
        <form action="/search" method="GET" className="max-w-xl">
          <div className="flex items-center bg-archive-gray-900 border border-archive-gray-700 overflow-hidden focus-within:border-archive-accent/50 transition-colors">
            <input
              type="text"
              name="q"
              placeholder="Search artists, songs, albums, cities, movements..."
              className="flex-1 bg-transparent text-archive-white placeholder-archive-gray-500 text-sm py-4 px-4 outline-none"
              autoFocus
            />
            <button
              type="submit"
              className="px-6 py-4 bg-archive-accent text-archive-black text-xs font-bold tracking-wider uppercase hover:bg-archive-accent-dim transition-colors"
            >
              Search
            </button>
          </div>
        </form>
        <div className="mt-10">
          <p className="text-archive-gray-500 text-sm mb-3">Try searching for:</p>
          <div className="flex flex-wrap gap-2">
            {["DIVINE", "Mumbai", "KR$NA", "Gully", "Kalamkaar", "Seedhe Maut", "timeline"].map((s) => (
              <Link
                key={s}
                href={`/search?q=${encodeURIComponent(s)}`}
                className="px-3 py-1.5 border border-archive-gray-700 text-archive-gray-400 text-xs hover:border-archive-accent/40 hover:text-archive-accent transition-all"
              >
                {s}
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const supabase = getSupabase();
  // PostgREST .or() syntax cannot contain %, _, commas or parentheses inside
  // a value, so strip them from the user term before building the pattern.
  const term = `%${query.replace(/[%_,()\\]/g, "")}%`;

  const [matchedArtists, matchedSongs, matchedAlbums, matchedScenes, matchedMovements, matchedBeefs, matchedLabels, matchedEvents] =
    await Promise.all([
      selectAll<Artist>(supabase.from("artists").select("*").or(`stage_name.ilike.${term},city.ilike.${term},genres.ilike.${term},bio.ilike.${term},languages.ilike.${term}`).limit(10)),
      selectAll<Song>(supabase.from("songs").select("*").or(`title.ilike.${term},description.ilike.${term}`).limit(10)),
      selectAll<Album>(supabase.from("albums").select("*").or(`title.ilike.${term},description.ilike.${term}`).limit(10)),
      selectAll<Scene>(supabase.from("scenes").select("*").or(`name.ilike.${term},description.ilike.${term}`).limit(10)),
      selectAll<Movement>(supabase.from("movements").select("*").or(`name.ilike.${term},description.ilike.${term}`).limit(10)),
      selectAll<Beef>(supabase.from("beefs").select("*").or(`title.ilike.${term},participants.ilike.${term}`).limit(10)),
      selectAll<Label>(supabase.from("labels").select("*").or(`name.ilike.${term},description.ilike.${term}`).limit(10)),
      selectAll<TimelineEvent>(supabase.from("timeline_events").select("*").or(`title.ilike.${term},description.ilike.${term}`).limit(10)),
    ]);

  const totalResults =
    matchedArtists.length +
    matchedSongs.length +
    matchedAlbums.length +
    matchedScenes.length +
    matchedMovements.length +
    matchedBeefs.length +
    matchedLabels.length +
    matchedEvents.length;

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
      <div className="mb-8">
        <p className="text-archive-gray-500 text-xs mb-2">
          {totalResults} results for
        </p>
        <h1 className="text-3xl md:text-4xl font-black text-archive-white tracking-tight">
          &ldquo;{query}&rdquo;
        </h1>
        <div className="mt-4 h-px bg-gradient-to-r from-archive-accent/40 via-archive-gray-800 to-transparent" />
      </div>

      {/* Search again */}
      <form action="/search" method="GET" className="max-w-xl mb-12">
        <div className="flex items-center bg-archive-gray-900 border border-archive-gray-700 overflow-hidden focus-within:border-archive-accent/50 transition-colors">
          <input
            type="text"
            name="q"
            defaultValue={query}
            className="flex-1 bg-transparent text-archive-white placeholder-archive-gray-500 text-sm py-3 px-4 outline-none"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-archive-accent text-archive-black text-xs font-bold tracking-wider uppercase"
          >
            Search
          </button>
        </div>
      </form>

      {totalResults === 0 && (
        <div className="border border-archive-gray-800 bg-archive-dark p-12 text-center">
          <p className="text-archive-gray-400 text-lg">No results found.</p>
          <p className="text-archive-gray-500 text-sm mt-2">
            Try a different search term or browse the archive sections.
          </p>
        </div>
      )}

      {/* Artists */}
      {matchedArtists.length > 0 && (
        <section className="mb-10">
          <h2 className="text-archive-accent text-[10px] tracking-[0.3em] uppercase font-semibold mb-4">
            Artists ({matchedArtists.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {matchedArtists.map((a) => (
              <Link
                key={a.id}
                href={`/artists/${a.slug}`}
                className="group border border-archive-gray-800 bg-archive-dark hover:border-archive-accent/30 transition-all p-4 flex items-center gap-4"
              >
                <div className="w-10 h-10 bg-archive-gray-800 border border-archive-gray-700 flex items-center justify-center text-archive-accent font-bold text-sm shrink-0">
                  {a.stage_name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-archive-white font-semibold group-hover:text-archive-accent transition-colors">
                    {a.stage_name}
                  </h3>
                  <p className="text-archive-gray-500 text-xs">
                    {[a.city, a.active_from ? `Since ${a.active_from}` : null].filter(Boolean).join(" · ")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Songs */}
      {matchedSongs.length > 0 && (
        <section className="mb-10">
          <h2 className="text-archive-accent text-[10px] tracking-[0.3em] uppercase font-semibold mb-4">
            Songs ({matchedSongs.length})
          </h2>
          <div className="border border-archive-gray-800 divide-y divide-archive-gray-800">
            {matchedSongs.map((s) => (
              <div key={s.id} className="p-4 hover:bg-archive-gray-900/50 transition-colors">
                <div className="flex items-center gap-4">
                  <span className="text-archive-accent font-mono text-xs w-14">{s.release_date}</span>
                  <h3 className="text-archive-white font-semibold text-sm">{s.title}</h3>
                  <span className="text-archive-gray-600 text-[10px] ml-auto">{s.type}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Albums */}
      {matchedAlbums.length > 0 && (
        <section className="mb-10">
          <h2 className="text-archive-accent text-[10px] tracking-[0.3em] uppercase font-semibold mb-4">
            Albums ({matchedAlbums.length})
          </h2>
          <div className="border border-archive-gray-800 divide-y divide-archive-gray-800">
            {matchedAlbums.map((a) => (
              <div key={a.id} className="p-4 hover:bg-archive-gray-900/50 transition-colors">
                <div className="flex items-center gap-4">
                  <span className="text-archive-accent font-mono text-xs w-14">{a.release_date}</span>
                  <h3 className="text-archive-white font-semibold text-sm">{a.title}</h3>
                  <span className="text-archive-gray-600 text-[10px] ml-auto">{a.type}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Scenes */}
      {matchedScenes.length > 0 && (
        <section className="mb-10">
          <h2 className="text-archive-accent text-[10px] tracking-[0.3em] uppercase font-semibold mb-4">
            Scenes ({matchedScenes.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {matchedScenes.map((s) => (
              <Link
                key={s.id}
                href={`/scenes/${s.slug}`}
                className="group border border-archive-gray-800 bg-archive-dark hover:border-archive-accent/30 transition-all p-4"
              >
                <h3 className="text-archive-white font-semibold group-hover:text-archive-accent transition-colors">
                  {s.name}
                </h3>
                {s.period && <p className="text-archive-gray-500 text-xs mt-1">{s.period}</p>}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Movements */}
      {matchedMovements.length > 0 && (
        <section className="mb-10">
          <h2 className="text-archive-accent text-[10px] tracking-[0.3em] uppercase font-semibold mb-4">
            Movements ({matchedMovements.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {matchedMovements.map((m) => (
              <Link
                key={m.id}
                href={`/movements/${m.slug}`}
                className="group border border-archive-gray-800 bg-archive-dark hover:border-archive-accent/30 transition-all p-4"
              >
                <h3 className="text-archive-white font-semibold group-hover:text-archive-accent transition-colors">
                  {m.name}
                </h3>
                {m.period && <p className="text-archive-gray-500 text-xs mt-1">{m.period}</p>}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Beefs */}
      {matchedBeefs.length > 0 && (
        <section className="mb-10">
          <h2 className="text-archive-accent text-[10px] tracking-[0.3em] uppercase font-semibold mb-4">
            Beefs ({matchedBeefs.length})
          </h2>
          <div className="space-y-3">
            {matchedBeefs.map((b) => (
              <Link
                key={b.id}
                href={`/beefs/${b.slug}`}
                className="group block border border-archive-gray-800 bg-archive-dark hover:border-archive-red/30 transition-all p-4"
              >
                <h3 className="text-archive-white font-semibold group-hover:text-archive-red transition-colors">
                  {b.title}
                </h3>
                {b.participants && <p className="text-archive-gray-500 text-xs mt-1">{b.participants}</p>}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Labels */}
      {matchedLabels.length > 0 && (
        <section className="mb-10">
          <h2 className="text-archive-accent text-[10px] tracking-[0.3em] uppercase font-semibold mb-4">
            Labels ({matchedLabels.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {matchedLabels.map((l) => (
              <Link
                key={l.id}
                href={`/labels/${l.slug}`}
                className="group border border-archive-gray-800 bg-archive-dark hover:border-archive-accent/30 transition-all p-4"
              >
                <h3 className="text-archive-white font-semibold group-hover:text-archive-accent transition-colors">
                  {l.name}
                </h3>
                {l.city && <p className="text-archive-gray-500 text-xs mt-1">{l.city}</p>}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Timeline Events */}
      {matchedEvents.length > 0 && (
        <section className="mb-10">
          <h2 className="text-archive-accent text-[10px] tracking-[0.3em] uppercase font-semibold mb-4">
            Timeline Events ({matchedEvents.length})
          </h2>
          <div className="border border-archive-gray-800 divide-y divide-archive-gray-800">
            {matchedEvents.map((e) => (
              <div key={e.id} className="p-4 hover:bg-archive-gray-900/50 transition-colors">
                <div className="flex items-baseline gap-3">
                  <span className="text-archive-accent font-mono text-xs">{e.date}</span>
                  <h3 className="text-archive-white font-semibold text-sm">{e.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
