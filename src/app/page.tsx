import Link from "next/link";
import { getSupabase, selectAll } from "@/db/supabase";
import type { Artist, TimelineEvent, Scene, Movement, Story, Song, Album, Label } from "@/db/types";
import { SectionHeader } from "@/components/SectionHeader";
import { ConfidenceBadge } from "@/components/ConfidenceBadge";

export const dynamic = "force-dynamic";

const regionMap: { name: string; slug: string; cities: string }[] = [
  { name: "Mumbai", slug: "mumbai-hip-hop", cities: "DIVINE, Naezy, MC ST∆N" },
  { name: "Delhi", slug: "delhi-hip-hop", cities: "KR$NA, Seedhe Maut, Prabh Deep" },
  { name: "Punjab", slug: "punjab-hip-hop", cities: "Bohemia, Sidhu Moose Wala" },
  { name: "Bangalore", slug: "bangalore-hip-hop", cities: "Hanumankind, Brodha V" },
  { name: "Pune", slug: "pune-hip-hop", cities: "MC ST∆N" },
  { name: "Tamil Nadu", slug: "tamil-hip-hop", cities: "Arivu, Hiphop Tamizha" },
];

const languageList = [
  "Hindi", "Punjabi", "Tamil", "Marathi", "Malayalam",
  "Kannada", "Telugu", "Bengali", "Haryanvi", "English",
];

export default async function HomePage() {
  const supabase = getSupabase();
  const [allArtists, timeline, allScenes, allMovements, allStories, allSongs, allAlbums, allLabels] =
    await Promise.all([
      selectAll<Artist>(supabase.from("artists").select("*").order("documentation_score", { ascending: false }).limit(8)),
      selectAll<TimelineEvent>(supabase.from("timeline_events").select("*").order("year", { ascending: true }).limit(20)),
      selectAll<Scene>(supabase.from("scenes").select("*").limit(10)),
      selectAll<Movement>(supabase.from("movements").select("*").limit(6)),
      selectAll<Story>(supabase.from("stories").select("*").limit(4)),
      selectAll<Song>(supabase.from("songs").select("*").limit(6)),
      selectAll<Album>(supabase.from("albums").select("*").limit(6)),
      selectAll<Label>(supabase.from("labels").select("*").limit(6)),
    ]);

  return (
    <div>
      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-archive-gray-900/50 via-archive-black to-archive-black" />
        <div className="absolute inset-0 opacity-5">
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(200,160,0,0.1) 40px, rgba(200,160,0,0.1) 41px)",
            }}
          />
        </div>
        <div className="relative max-w-[1400px] mx-auto px-4 md:px-8 pt-20 md:pt-32 pb-16 md:pb-24">
          <div className="max-w-4xl">
            <p className="text-archive-accent text-[11px] md:text-xs tracking-[0.4em] uppercase font-semibold mb-6">
              The Digital Archive
            </p>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-archive-white tracking-tighter leading-[0.9] mb-6">
              THE HISTORY
              <br />
              <span className="text-archive-accent">OF INDIAN</span>
              <br />
              HIP-HOP.
            </h1>
            <p className="text-archive-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-10">
              Artists. Music. Movements. Scenes. Moments. Stories. Sources.
            </p>

            {/* Search */}
            <form
              action="/search"
              method="GET"
              className="relative max-w-xl"
            >
              <div className="flex items-center bg-archive-gray-900 border border-archive-gray-700 rounded-sm overflow-hidden focus-within:border-archive-accent/50 transition-colors">
                <svg
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  className="text-archive-gray-500 ml-4 shrink-0"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  type="text"
                  name="q"
                  placeholder="Search artists, songs, albums, cities, movements..."
                  className="flex-1 bg-transparent text-archive-white placeholder-archive-gray-500 text-sm py-4 px-4 outline-none"
                />
                <button
                  type="submit"
                  className="px-6 py-4 bg-archive-accent text-archive-black text-xs font-bold tracking-wider uppercase hover:bg-archive-accent-dim transition-colors"
                >
                  Search
                </button>
              </div>
            </form>
          </div>

          {/* Quick Nav */}
          <div className="mt-16 flex flex-wrap gap-3">
            {[
              { label: "Timeline", href: "/timeline" },
              { label: "Artists", href: "/artists" },
              { label: "Music", href: "/music" },
              { label: "Scenes", href: "/scenes" },
              { label: "Movements", href: "/movements" },
              { label: "Battles", href: "/battles" },
              { label: "Beefs", href: "/beefs" },
              { label: "Labels", href: "/labels" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 border border-archive-gray-700 text-archive-gray-400 hover:text-archive-accent hover:border-archive-accent/40 text-[11px] tracking-[0.15em] uppercase font-medium transition-all"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ MASTER TIMELINE ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-20">
        <SectionHeader label="Explore" title="The Timeline" href="/timeline" />

        {/* Era Selector */}
        <div className="flex items-center gap-0 mb-10 overflow-x-auto pb-2">
          {["1990s", "2000s", "2010s", "2020s"].map((era, i) => (
            <div key={era} className="flex items-center">
              <Link
                href={`/timeline?era=${era}`}
                className="px-4 py-2 text-xs tracking-wider font-mono text-archive-gray-400 hover:text-archive-accent transition-colors whitespace-nowrap"
              >
                {era}
              </Link>
              {i < 3 && (
                <div className="w-8 md:w-16 h-px bg-archive-gray-700" />
              )}
            </div>
          ))}
        </div>

        {/* Timeline Events */}
        <div className="pl-6 timeline-line space-y-6">
          {timeline.slice(0, 10).map((event) => (
            <div key={event.id} className="relative pl-6">
              <div className="absolute -left-[3px] top-1.5 w-[7px] h-[7px] rounded-full bg-archive-accent" />
              <div className="flex items-baseline gap-3 mb-1">
                <span className="text-archive-accent font-mono text-sm font-semibold">
                  {event.date}
                </span>
                <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">
                  {event.type}
                </span>
                <ConfidenceBadge level={event.confidence} />
              </div>
              <h3 className="text-archive-white font-semibold text-base mb-1">
                {event.title}
              </h3>
              <p className="text-archive-gray-400 text-sm leading-relaxed">
                {event.description}
              </p>
              {event.why_it_matters && (
                <p className="text-archive-gray-500 text-xs mt-1 italic">
                  ↳ {event.why_it_matters}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 pl-6">
          <Link
            href="/timeline"
            className="text-archive-accent hover:text-archive-accent-dim text-sm font-medium transition-colors"
          >
            Explore full timeline →
          </Link>
        </div>
      </section>

      {/* ═══ FEATURED STORIES ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
        <SectionHeader
          label="Featured"
          title="Stories"
          href="/archive"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {allStories.map((story) => (
            <Link
              key={story.id}
              href={`/archive/${story.slug}`}
              className="group block border border-archive-gray-800 bg-archive-dark hover:border-archive-accent/30 transition-all p-6 md:p-8"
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

      {/* ═══ ARTIST SPOTLIGHT ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
        <SectionHeader
          label="Database"
          title="Artist Directory"
          href="/artists"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {allArtists.map((artist) => (
            <Link
              key={artist.id}
              href={`/artists/${artist.slug}`}
              className="group block border border-archive-gray-800 bg-archive-gray-900 hover:border-archive-accent/30 transition-all p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-archive-gray-800 border border-archive-gray-700 flex items-center justify-center text-archive-accent font-black text-sm">
                  {artist.stage_name.charAt(0)}
                </div>
                {artist.category && (
                  <span className="text-[9px] tracking-wider uppercase font-mono text-archive-gray-500 border border-archive-gray-700 px-2 py-0.5">
                    {artist.category}
                  </span>
                )}
              </div>
              <h3 className="text-archive-white font-bold text-base group-hover:text-archive-accent transition-colors">
                {artist.stage_name}
              </h3>
              <div className="flex items-center gap-2 mt-1 text-archive-gray-500 text-xs">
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
            </Link>
          ))}
        </div>
      </section>

      {/* ═══ LANDMARK RELEASES ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
        <SectionHeader
          label="Music"
          title="Landmark Releases"
          href="/music"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {allSongs.map((song) => (
            <div
              key={song.id}
              className="border border-archive-gray-800 bg-archive-dark p-5 hover:border-archive-gray-700 transition-colors"
            >
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-archive-accent font-mono text-xs">
                  {song.release_date}
                </span>
                <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">
                  {song.type}
                </span>
              </div>
              <h3 className="text-archive-white font-bold text-base">
                {song.title}
              </h3>
              {song.features && (
                <p className="text-archive-gray-500 text-xs mt-1">
                  feat. {song.features}
                </p>
              )}
              {song.producer && (
                <p className="text-archive-gray-600 text-[11px] mt-1 font-mono">
                  Prod. {song.producer}
                </p>
              )}
              {song.historical_context && (
                <p className="text-archive-gray-400 text-xs mt-3 leading-relaxed border-l-2 border-archive-accent/30 pl-3">
                  {song.historical_context}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ═══ EXPLORE INDIA — SCENES ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
        <SectionHeader
          label="Explore India"
          title="Hip-Hop Scenes"
          href="/scenes"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {regionMap.map((region) => (
            <Link
              key={region.slug}
              href={`/scenes/${region.slug}`}
              className="group block border border-archive-gray-800 bg-archive-gray-900 hover:border-archive-accent/40 transition-all p-4 text-center"
            >
              <h3 className="text-archive-white font-bold text-lg group-hover:text-archive-accent transition-colors">
                {region.name}
              </h3>
              <p className="text-archive-gray-600 text-[10px] mt-2 leading-relaxed">
                {region.cities}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══ DHH BY LANGUAGE ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
        <SectionHeader label="Languages" title="Hip-Hop by Language" />
        <div className="flex flex-wrap gap-2">
          {languageList.map((lang) => (
            <span
              key={lang}
              className="px-4 py-2 border border-archive-gray-800 text-archive-gray-400 text-xs tracking-wider uppercase hover:border-archive-accent/40 hover:text-archive-accent transition-all cursor-pointer"
            >
              {lang}
            </span>
          ))}
        </div>
      </section>

      {/* ═══ MOVEMENTS ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
        <SectionHeader
          label="Culture"
          title="Movements"
          href="/movements"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allMovements.map((movement) => (
            <Link
              key={movement.id}
              href={`/movements/${movement.slug}`}
              className="group block border border-archive-gray-800 bg-archive-dark hover:border-archive-accent/30 transition-all p-6"
            >
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-archive-accent text-[10px] tracking-[0.3em] uppercase font-mono">
                  {movement.period}
                </span>
                {movement.region && (
                  <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">
                    {movement.region}
                  </span>
                )}
              </div>
              <h3 className="text-archive-white text-lg font-bold group-hover:text-archive-accent transition-colors">
                {movement.name}
              </h3>
              {movement.description && (
                <p className="text-archive-gray-400 text-sm mt-2 leading-relaxed line-clamp-2">
                  {movement.description}
                </p>
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* ═══ LABELS ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
        <SectionHeader
          label="Industry"
          title="Labels & Organizations"
          href="/labels"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {allLabels.map((label) => (
            <Link
              key={label.id}
              href={`/labels/${label.slug}`}
              className="group block border border-archive-gray-800 bg-archive-gray-900 hover:border-archive-accent/30 transition-all p-5"
            >
              <h3 className="text-archive-white font-bold text-base group-hover:text-archive-accent transition-colors">
                {label.name}
              </h3>
              <div className="flex items-center gap-2 mt-1 text-archive-gray-500 text-xs">
                {label.city && <span>{label.city}</span>}
                {label.city && label.founded && (
                  <span className="text-archive-gray-700">·</span>
                )}
                {label.founded && <span>Est. {label.founded}</span>}
              </div>
              {label.status && (
                <span className={`inline-block mt-3 text-[10px] tracking-wider uppercase font-mono ${label.status === "Active" ? "text-archive-green" : "text-archive-gray-500"}`}>
                  {label.status}
                </span>
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* ═══ ALBUMS ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
        <SectionHeader
          label="Discography"
          title="Notable Albums"
          href="/music"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {allAlbums.map((album) => (
            <div
              key={album.id}
              className="border border-archive-gray-800 bg-archive-dark p-5 hover:border-archive-gray-700 transition-colors"
            >
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-archive-accent font-mono text-xs">
                  {album.release_date}
                </span>
                <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">
                  {album.type}
                </span>
              </div>
              <h3 className="text-archive-white font-bold text-base">
                {album.title}
              </h3>
              {album.label_name && (
                <p className="text-archive-gray-600 text-[11px] mt-1 font-mono">
                  {album.label_name}
                </p>
              )}
              {album.description && (
                <p className="text-archive-gray-400 text-xs mt-3 leading-relaxed">
                  {album.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ═══ TRACE THE STORY ═══ */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-20">
        <SectionHeader
          label="Trace the Story"
          title="How Did Indian Hip-Hop Get Here?"
        />
        <div className="max-w-3xl">
          <div className="pl-6 timeline-line space-y-8">
            {[
              { era: "Early Influences", label: "1980s–1990s", desc: "The first traces of rap in Indian popular music" },
              { era: "Desi Hip-Hop Emerges", label: "2000s", desc: "Punjabi rap, early underground, Bohemia, Mafia Mundeer" },
              { era: "The Underground Builds", label: "2010–2015", desc: "Mumbai and Delhi scenes develop, YouTube becomes the platform" },
              { era: "Gully Movement", label: "2015–2018", desc: "DIVINE, Naezy, street rap gains cultural recognition" },
              { era: "Mainstream Breakthrough", label: "2018–2020", desc: "Gully Boy, MTV Hustle, commercial success for independent artists" },
              { era: "The Independent Era", label: "2020–Present", desc: "Labels, collectives, regional expansion, global recognition" },
            ].map((step, i) => (
              <div key={i} className="relative pl-6">
                <div className="absolute -left-[3px] top-1.5 w-[7px] h-[7px] rounded-full bg-archive-accent" />
                <span className="text-archive-accent font-mono text-xs">
                  {step.label}
                </span>
                <h3 className="text-archive-white font-bold text-lg mt-1">
                  {step.era}
                </h3>
                <p className="text-archive-gray-400 text-sm mt-1">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 pl-6">
            <Link
              href="/timeline"
              className="inline-flex items-center gap-2 px-6 py-3 bg-archive-accent text-archive-black text-xs font-bold tracking-wider uppercase hover:bg-archive-accent-dim transition-colors"
            >
              Explore the Full Timeline
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
