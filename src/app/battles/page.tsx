import { getSupabase, selectAll } from "@/db/supabase";
import type { Battle } from "@/db/types";
import Link from "next/link";
import { ConfidenceBadge } from "@/components/ConfidenceBadge";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Battles — DHH Archive",
  description: "The battle archive of Indian Hip-Hop.",
};

export default async function BattlesPage() {
  const supabase = getSupabase();
  const allBattles = await selectAll<Battle>(supabase.from("battles").select("*"));

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
      <div className="mb-12">
        <p className="text-archive-accent text-[10px] tracking-[0.4em] uppercase font-semibold mb-3">
          Database
        </p>
        <h1 className="text-4xl md:text-5xl font-black text-archive-white tracking-tight">
          Battle Archive
        </h1>
        <p className="text-archive-gray-400 text-sm mt-3 max-w-2xl">
          Documented rap battles and lyrical confrontations in Indian Hip-Hop.
          This archive distinguishes between formal battles, informal battles,
          and battle-like exchanges.
        </p>
        <div className="mt-4 h-px bg-gradient-to-r from-archive-accent/40 via-archive-gray-800 to-transparent" />
      </div>

      {allBattles.length === 0 ? (
        <div className="border border-archive-gray-800 bg-archive-dark p-12 text-center">
          <p className="text-archive-gray-500 text-sm">
            The battle archive is currently being researched and compiled.
          </p>
          <p className="text-archive-gray-600 text-xs mt-2">
            Documented battles will appear here as research is verified.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {allBattles.map((battle) => (
            <div
              key={battle.id}
              className="border border-archive-gray-800 bg-archive-dark p-6 hover:border-archive-gray-700 transition-colors"
            >
              <div className="flex flex-wrap items-baseline gap-3 mb-2">
                {battle.date && (
                  <span className="text-archive-accent font-mono text-xs">{battle.date}</span>
                )}
                {battle.format && (
                  <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">{battle.format}</span>
                )}
                <ConfidenceBadge level={battle.confidence} />
              </div>
              <h2 className="text-archive-white text-xl font-bold">{battle.title}</h2>
              {battle.participants && (
                <p className="text-archive-gray-400 text-sm mt-1">{battle.participants}</p>
              )}
              {battle.city && (
                <p className="text-archive-gray-500 text-xs mt-1">📍 {battle.city}</p>
              )}
              {battle.description && (
                <p className="text-archive-gray-400 text-sm mt-3 leading-relaxed">{battle.description}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
