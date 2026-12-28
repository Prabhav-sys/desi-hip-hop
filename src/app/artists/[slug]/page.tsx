import { getSupabase, selectAll, selectOne } from "@/db/supabase";
import type { Artist, Song, Album } from "@/db/types";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ConfidenceBadge } from "@/components/ConfidenceBadge";

export const dynamic = "force-dynamic";

type TimelineItem = { year: string; event: string; description: string };

export default async function ArtistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const supabase = getSupabase();
  const artist = await selectOne<Artist>(
    supabase.from("artists").select("*").eq("slug", slug).maybeSingle()
  );

  if (!artist) return notFound();

  const artistSongs = await selectAll<Song>(
    supabase.from("songs").select("*").eq("artist_id", artist.id)
  );

  const artistAlbums = await selectAll<Album>(
    supabase.from("albums").select("*").eq("artist_id", artist.id)
  );

  // career_timeline may be an array (current seeds) or a legacy JSON
  // *string* (older seeds). Normalise both so a
  // string can never reach `.map()` below and crash the profile page.
  const rawTimeline: unknown = artist.career_timeline;
  const timeline: TimelineItem[] = Array.isArray(rawTimeline)
    ? (rawTimeline as TimelineItem[])
    : typeof rawTimeline === "string"
      ? (() => {
          try {
            const parsed: unknown = JSON.parse(rawTimeline);
            return Array.isArray(parsed) ? (parsed as TimelineItem[]) : [];
          } catch {
            return [];
          }
        })()
      : [];

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-archive-gray-500 text-xs mb-8">
        <Link href="/" className="hover:text-archive-accent transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link
          href="/artists"
          className="hover:text-archive-accent transition-colors"
        >
          Artists
        </Link>
        <span>/</span>
        <span className="text-archive-gray-300">{artist.stage_name}</span>
      </div>

      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            {artist.category && (
              <span className="text-[10px] tracking-wider uppercase font-mono text-archive-accent border border-archive-accent/30 px-2 py-0.5">
                {artist.category}
              </span>
            )}
            <ConfidenceBadge level="WELL SUPPORTED" />
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-archive-white tracking-tighter leading-[0.9]">
            {artist.stage_name}
          </h1>

          {artist.real_name && (
            <p className="text-archive-gray-400 text-lg mt-3">
              {artist.real_name}
            </p>
          )}

          {artist.aliases && (
            <p className="text-archive-gray-500 text-sm mt-1">
              Also known as: {artist.aliases}
            </p>
          )}

          <div className="mt-6 h-px bg-gradient-to-r from-archive-accent/40 via-archive-gray-800 to-transparent" />

          {artist.bio && (
            <p className="text-archive-gray-300 text-base leading-relaxed mt-6 max-w-2xl">
              {artist.bio}
            </p>
          )}
        </div>

        {/* Sidebar Metadata */}
        <div className="border border-archive-gray-800 bg-archive-dark p-6">
          <h3 className="text-archive-gray-300 text-[11px] tracking-[0.2em] uppercase font-semibold mb-4">
            Profile Data
          </h3>
          <div className="space-y-3 text-sm">
            {[
              { label: "City", value: artist.city },
              { label: "State", value: artist.state },
              { label: "Country", value: artist.country },
              { label: "Active From", value: artist.active_from },
              { label: "Active To", value: artist.active_to || "Present" },
              { label: "Languages", value: artist.languages },
              { label: "Genres", value: artist.genres },
            ]
              .filter((item) => item.value)
              .map((item) => (
                <div
                  key={item.label}
                  className="flex justify-between items-baseline border-b border-archive-gray-800 pb-2"
                >
                  <span className="text-archive-gray-500 text-xs uppercase tracking-wider">
                    {item.label}
                  </span>
                  <span className="text-archive-gray-200 text-xs text-right max-w-[60%]">
                    {item.value}
                  </span>
                </div>
              ))}
          </div>

          {/* Documentation Score */}
          <div className="mt-6 pt-4 border-t border-archive-gray-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] tracking-wider uppercase text-archive-gray-500">
                Documentation Score
              </span>
              <span className="text-archive-accent font-mono text-sm font-semibold">
                {artist.documentation_score}%
              </span>
            </div>
            <div className="h-1.5 bg-archive-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-archive-accent rounded-full transition-all"
                style={{ width: `${artist.documentation_score}%` }}
              />
            </div>
          </div>

          {/* External Links */}
          <div className="mt-6 pt-4 border-t border-archive-gray-800 space-y-2">
            {artist.spotify_url && (
              <a
                href={artist.spotify_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-archive-gray-400 hover:text-archive-accent text-xs transition-colors"
              >
                → Spotify
              </a>
            )}
            {artist.youtube_url && (
              <a
                href={artist.youtube_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-archive-gray-400 hover:text-archive-accent text-xs transition-colors"
              >
                → YouTube
              </a>
            )}
            {artist.instagram_url && (
              <a
                href={artist.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-archive-gray-400 hover:text-archive-accent text-xs transition-colors"
              >
                → Instagram
              </a>
            )}
          </div>
        </div>
      </div>

      {/* ═══ CAREER TIMELINE ═══ */}
      {timeline.length > 0 && (
        <section className="mb-16">
          <h2 className="text-archive-white text-2xl font-bold mb-6 tracking-tight">
            Career Timeline
          </h2>
          <div className="pl-6 timeline-line space-y-6">
            {timeline.map((item, i) => (
              <div key={i} className="relative pl-6">
                <div className="absolute -left-[3px] top-1.5 w-[7px] h-[7px] rounded-full bg-archive-accent" />
                <span className="text-archive-accent font-mono text-sm font-semibold">
                  {item.year}
                </span>
                <h3 className="text-archive-white font-semibold text-base mt-0.5">
                  {item.event}
                </h3>
                <p className="text-archive-gray-400 text-sm mt-1">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ═══ DISCOGRAPHY ═══ */}
      {artistAlbums.length > 0 && (
        <section className="mb-16">
          <h2 className="text-archive-white text-2xl font-bold mb-6 tracking-tight">
            Discography
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {artistAlbums.map((album) => (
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
      )}

      {/* ═══ SONGS ═══ */}
      {artistSongs.length > 0 && (
        <section className="mb-16">
          <h2 className="text-archive-white text-2xl font-bold mb-6 tracking-tight">
            Notable Songs
          </h2>
          <div className="border border-archive-gray-800 divide-y divide-archive-gray-800">
            {artistSongs.map((song) => (
              <div
                key={song.id}
                className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 p-4 hover:bg-archive-gray-900/50 transition-colors"
              >
                <span className="text-archive-accent font-mono text-xs w-16 shrink-0">
                  {song.release_date}
                </span>
                <h3 className="text-archive-white font-semibold text-sm flex-1">
                  {song.title}
                  {song.features && (
                    <span className="text-archive-gray-500 font-normal">
                      {" "}
                      feat. {song.features}
                    </span>
                  )}
                </h3>
                {song.producer && (
                  <span className="text-archive-gray-600 text-[11px] font-mono">
                    Prod. {song.producer}
                  </span>
                )}
                <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">
                  {song.type}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ═══ RESEARCH GAPS ═══ */}
      <section className="border border-archive-gray-800 bg-archive-dark p-6">
        <h3 className="text-archive-gray-300 text-[11px] tracking-[0.2em] uppercase font-semibold mb-3">
          Documentation Gaps
        </h3>
        <p className="text-archive-gray-500 text-sm leading-relaxed">
          This profile may contain incomplete information. Areas that require
          additional research include: complete discography, collaboration
          history, live performance archive, interview archive, influence
          mapping, and source verification. If you have verifiable information,
          consider contributing to the archive.
        </p>
      </section>
    </div>
  );
}
