import { getSupabase, selectAll } from "@/db/supabase";
import type { Scene } from "@/db/types";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Scenes — DHH Archive",
  description: "Explore regional Hip-Hop scenes across India.",
};

export default async function ScenesPage() {
  const supabase = getSupabase();
  const allScenes = await selectAll<Scene>(supabase.from("scenes").select("*"));

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
      <div className="mb-12">
        <p className="text-archive-accent text-[10px] tracking-[0.4em] uppercase font-semibold mb-3">
          Explore India
        </p>
        <h1 className="text-4xl md:text-5xl font-black text-archive-white tracking-tight">
          Hip-Hop Scenes
        </h1>
        <p className="text-archive-gray-400 text-sm mt-3 max-w-2xl">
          Indian Hip-Hop is not just Mumbai and Delhi. Every region has its own
          history, artists, and cultural context. Explore the documented scenes
          below.
        </p>
        <div className="mt-4 h-px bg-gradient-to-r from-archive-accent/40 via-archive-gray-800 to-transparent" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {allScenes.map((scene) => (
          <Link
            key={scene.id}
            href={`/scenes/${scene.slug}`}
            className="group block border border-archive-gray-800 bg-archive-dark hover:border-archive-accent/30 transition-all p-8"
          >
            <div className="flex items-baseline justify-between mb-3">
              {scene.period && (
                <span className="text-archive-accent text-[10px] tracking-[0.3em] uppercase font-mono">
                  {scene.period}
                </span>
              )}
              {scene.region && (
                <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">
                  {scene.region}
                </span>
              )}
            </div>
            <h2 className="text-archive-white text-2xl font-bold group-hover:text-archive-accent transition-colors">
              {scene.name}
            </h2>
            {scene.languages && (
              <p className="text-archive-gray-500 text-xs mt-2">
                🗣 {scene.languages}
              </p>
            )}
            {scene.description && (
              <p className="text-archive-gray-400 text-sm mt-3 leading-relaxed line-clamp-3">
                {scene.description}
              </p>
            )}
            {scene.key_artists && (
              <div className="mt-4 pt-3 border-t border-archive-gray-800">
                <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">
                  Key Artists:
                </span>
                <p className="text-archive-gray-400 text-xs mt-1">
                  {scene.key_artists}
                </p>
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
