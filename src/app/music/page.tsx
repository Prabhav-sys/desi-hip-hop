import { getSupabase, selectAll } from "@/db/supabase";
import type { Song, Album } from "@/db/types";
import { SectionHeader } from "@/components/SectionHeader";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Music — DHH Archive",
  description: "The music archive of Indian Hip-Hop — songs, albums, EPs, mixtapes.",
};

export default async function MusicPage() {
  const supabase = getSupabase();
  const [allSongs, allAlbums] = await Promise.all([
    selectAll<Song>(supabase.from("songs").select("*")),
    selectAll<Album>(supabase.from("albums").select("*")),
  ]);

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
      <div className="mb-12">
        <p className="text-archive-accent text-[10px] tracking-[0.4em] uppercase font-semibold mb-3">
          Archive
        </p>
        <h1 className="text-4xl md:text-5xl font-black text-archive-white tracking-tight">
          Music Archive
        </h1>
        <p className="text-archive-gray-400 text-sm mt-3 max-w-2xl">
          The documented music of Indian Hip-Hop. Songs, albums, EPs, mixtapes,
          freestyles, and diss tracks — indexed with historical context.
        </p>
        <div className="mt-4 h-px bg-gradient-to-r from-archive-accent/40 via-archive-gray-800 to-transparent" />
      </div>

      {/* Type filters */}
      <div className="flex flex-wrap gap-2 mb-12">
        {["ALL", "SONGS", "ALBUMS", "EPs", "MIXTAPES", "FREESTYLES", "DISS TRACKS"].map(
          (type) => (
            <span
              key={type}
              className="px-3 py-1.5 border border-archive-gray-700 text-archive-gray-400 text-[10px] tracking-[0.15em] uppercase font-mono cursor-pointer hover:border-archive-accent/40 hover:text-archive-accent transition-all"
            >
              {type}
            </span>
          )
        )}
      </div>

      {/* Albums Section */}
      <section className="mb-16">
        <SectionHeader label="Projects" title="Albums, EPs & Mixtapes" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {allAlbums.map((album) => (
            <div
              key={album.id}
              className="border border-archive-gray-800 bg-archive-dark hover:border-archive-gray-700 transition-colors p-6"
            >
              <div className="flex items-baseline justify-between mb-3">
                <span className="text-archive-accent font-mono text-xs">{album.release_date}</span>
                <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase font-mono border border-archive-gray-700 px-2 py-0.5">
                  {album.type}
                </span>
              </div>
              <h3 className="text-archive-white font-bold text-lg">{album.title}</h3>
              {album.label_name && (
                <p className="text-archive-gray-500 text-xs mt-1 font-mono">{album.label_name}</p>
              )}
              {album.language && (
                <p className="text-archive-gray-600 text-[10px] mt-1">🗣 {album.language}</p>
              )}
              {album.track_count && (
                <p className="text-archive-gray-600 text-[10px] mt-1">{album.track_count} tracks</p>
              )}
              {album.description && (
                <p className="text-archive-gray-400 text-sm mt-3 leading-relaxed">{album.description}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Songs Section */}
      <section>
        <SectionHeader label="Tracks" title="Notable Songs" />
        <div className="border border-archive-gray-800 divide-y divide-archive-gray-800">
          {allSongs.map((song) => (
            <div
              key={song.id}
              className="p-5 hover:bg-archive-gray-900/50 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
                <span className="text-archive-accent font-mono text-xs w-20 shrink-0">
                  {song.release_date}
                </span>
                <div className="flex-1">
                  <h3 className="text-archive-white font-semibold text-base">
                    {song.title}
                    {song.features && (
                      <span className="text-archive-gray-500 font-normal text-sm">
                        {" "}feat. {song.features}
                      </span>
                    )}
                  </h3>
                  {song.description && (
                    <p className="text-archive-gray-400 text-xs mt-1">{song.description}</p>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  {song.producer && (
                    <span className="text-archive-gray-600 text-[11px] font-mono">
                      Prod. {song.producer}
                    </span>
                  )}
                  {song.language && (
                    <span className="text-archive-gray-600 text-[10px]">{song.language}</span>
                  )}
                  <span className="text-archive-gray-700 text-[10px] tracking-wider uppercase border border-archive-gray-800 px-2 py-0.5">
                    {song.type}
                  </span>
                </div>
              </div>
              {song.historical_context && (
                <div className="mt-3 ml-0 md:ml-20 border-l-2 border-archive-accent/30 pl-3">
                  <p className="text-archive-gray-500 text-xs italic">{song.historical_context}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
