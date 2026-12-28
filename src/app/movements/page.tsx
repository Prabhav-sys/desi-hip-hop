import { getSupabase, selectAll } from "@/db/supabase";
import type { Movement } from "@/db/types";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Movements — DHH Archive",
  description: "Cultural movements that shaped Indian Hip-Hop.",
};

export default async function MovementsPage() {
  const supabase = getSupabase();
  const allMovements = await selectAll<Movement>(supabase.from("movements").select("*"));

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
      <div className="mb-12">
        <p className="text-archive-accent text-[10px] tracking-[0.4em] uppercase font-semibold mb-3">
          Culture
        </p>
        <h1 className="text-4xl md:text-5xl font-black text-archive-white tracking-tight">
          Movements
        </h1>
        <p className="text-archive-gray-400 text-sm mt-3 max-w-2xl">
          The cultural, social, and musical movements that shaped Indian
          Hip-Hop. Each movement represents a distinct wave of artistic
          expression with its own context and impact.
        </p>
        <div className="mt-4 h-px bg-gradient-to-r from-archive-accent/40 via-archive-gray-800 to-transparent" />
      </div>

      <div className="space-y-6">
        {allMovements.map((movement) => (
          <Link
            key={movement.id}
            href={`/movements/${movement.slug}`}
            className="group block border border-archive-gray-800 bg-archive-dark hover:border-archive-accent/30 transition-all p-8"
          >
            <div className="flex flex-wrap items-baseline gap-4 mb-3">
              {movement.period && (
                <span className="text-archive-accent text-xs tracking-[0.2em] uppercase font-mono">
                  {movement.period}
                </span>
              )}
              {movement.region && (
                <span className="text-archive-gray-500 text-xs">
                  📍 {movement.region}
                </span>
              )}
            </div>
            <h2 className="text-archive-white text-2xl md:text-3xl font-bold group-hover:text-archive-accent transition-colors">
              {movement.name}
            </h2>
            {movement.description && (
              <p className="text-archive-gray-400 text-sm mt-3 leading-relaxed max-w-3xl">
                {movement.description}
              </p>
            )}
            {movement.key_artists && (
              <div className="mt-4 pt-3 border-t border-archive-gray-800">
                <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">
                  Key Artists:
                </span>
                <p className="text-archive-gray-400 text-xs mt-1">
                  {movement.key_artists}
                </p>
              </div>
            )}
            <span className="inline-block mt-4 text-archive-gray-500 group-hover:text-archive-accent text-[11px] tracking-wider uppercase transition-colors">
              Explore movement →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
