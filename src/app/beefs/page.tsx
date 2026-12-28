import { getSupabase, selectAll } from "@/db/supabase";
import type { Beef } from "@/db/types";
import Link from "next/link";
import { ConfidenceBadge } from "@/components/ConfidenceBadge";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Beefs — DHH Archive",
  description: "Documented conflicts and confrontations in Indian Hip-Hop history.",
};

export default async function BeefsPage() {
  const supabase = getSupabase();
  const allBeefs = await selectAll<Beef>(supabase.from("beefs").select("*"));

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
      <div className="mb-12">
        <p className="text-archive-accent text-[10px] tracking-[0.4em] uppercase font-semibold mb-3">
          Database
        </p>
        <h1 className="text-4xl md:text-5xl font-black text-archive-white tracking-tight">
          Beef Archive
        </h1>
        <p className="text-archive-gray-400 text-sm mt-3 max-w-2xl">
          Documented conflicts, diss tracks, and confrontations in Indian Hip-Hop.
          Each entry distinguishes between disagreements, disses, battles, and
          full-scale beefs. Every claim is tracked to its source.
        </p>
        <div className="mt-4 h-px bg-gradient-to-r from-archive-accent/40 via-archive-gray-800 to-transparent" />
      </div>

      {/* Type Legend */}
      <div className="flex flex-wrap gap-3 mb-10">
        {["DISAGREEMENT", "CRITICISM", "DISS", "BATTLE", "BEEF", "FEUD"].map(
          (type) => (
            <span
              key={type}
              className="px-3 py-1 border border-archive-gray-700 text-archive-gray-500 text-[9px] tracking-[0.15em] uppercase font-mono"
            >
              {type}
            </span>
          )
        )}
      </div>

      <div className="space-y-6">
        {allBeefs.map((beef) => (
          <Link
            key={beef.id}
            href={`/beefs/${beef.slug}`}
            className="group block border border-archive-gray-800 bg-archive-dark hover:border-archive-red/30 transition-all p-8"
          >
            <div className="flex flex-wrap items-baseline gap-3 mb-3">
              {beef.type && (
                <span className="text-archive-red text-[10px] tracking-wider uppercase font-mono border border-archive-red/30 px-2 py-0.5">
                  {beef.type}
                </span>
              )}
              {beef.status && (
                <span className="text-archive-gray-500 text-[10px] tracking-wider uppercase">
                  {beef.status}
                </span>
              )}
              <ConfidenceBadge level={beef.confidence} />
            </div>
            <h2 className="text-archive-white text-2xl font-bold group-hover:text-archive-red transition-colors">
              {beef.title}
            </h2>
            {beef.participants && (
              <p className="text-archive-gray-400 text-sm mt-2">
                Participants: {beef.participants}
              </p>
            )}
            {beef.start_date && (
              <p className="text-archive-gray-500 text-xs mt-1 font-mono">
                Period: {beef.start_date}
                {beef.end_date ? ` – ${beef.end_date}` : ""}
              </p>
            )}
            {beef.context && (
              <p className="text-archive-gray-400 text-sm mt-3 leading-relaxed line-clamp-2">
                {beef.context}
              </p>
            )}
          </Link>
        ))}
      </div>

      <div className="mt-16 border border-archive-gray-800 bg-archive-dark p-6">
        <p className="text-archive-gray-500 text-xs leading-relaxed">
          <span className="text-archive-accent font-semibold">IMPORTANT:</span>{" "}
          This archive documents public confrontations as historical events. It does
          not take sides. Every entry separates documented facts from community
          interpretation. If you have verifiable corrections, consider contributing.
        </p>
      </div>
    </div>
  );
}
