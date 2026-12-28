import { getSupabase, selectAll } from "@/db/supabase";
import type { Label } from "@/db/types";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Labels & Organizations — DHH Archive",
  description: "Labels, companies, and organizations in Indian Hip-Hop.",
};

export default async function LabelsPage() {
  const supabase = getSupabase();
  const allLabels = await selectAll<Label>(supabase.from("labels").select("*"));

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
      <div className="mb-12">
        <p className="text-archive-accent text-[10px] tracking-[0.4em] uppercase font-semibold mb-3">
          Industry
        </p>
        <h1 className="text-4xl md:text-5xl font-black text-archive-white tracking-tight">
          Labels &amp; Organizations
        </h1>
        <p className="text-archive-gray-400 text-sm mt-3 max-w-2xl">
          The labels, companies, and organizations that built the infrastructure
          of Indian Hip-Hop. This archive distinguishes between signed, managed,
          distributed, and associated relationships.
        </p>
        <div className="mt-4 h-px bg-gradient-to-r from-archive-accent/40 via-archive-gray-800 to-transparent" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {allLabels.map((label) => (
          <Link
            key={label.id}
            href={`/labels/${label.slug}`}
            className="group block border border-archive-gray-800 bg-archive-dark hover:border-archive-accent/30 transition-all p-8"
          >
            <div className="flex items-baseline justify-between mb-3">
              {label.founded && (
                <span className="text-archive-accent text-xs font-mono">
                  Est. {label.founded}
                </span>
              )}
              {label.status && (
                <span className={`text-[10px] tracking-wider uppercase font-mono ${label.status === "Active" ? "text-archive-green" : "text-archive-gray-500"}`}>
                  {label.status}
                </span>
              )}
            </div>
            <h2 className="text-archive-white text-2xl font-bold group-hover:text-archive-accent transition-colors">
              {label.name}
            </h2>
            {label.city && (
              <p className="text-archive-gray-500 text-xs mt-1">📍 {label.city}</p>
            )}
            {label.founders && (
              <p className="text-archive-gray-400 text-sm mt-2">
                Founded by: {label.founders}
              </p>
            )}
            {label.description && (
              <p className="text-archive-gray-400 text-sm mt-3 leading-relaxed line-clamp-3">
                {label.description}
              </p>
            )}
            {label.artists_list && (
              <div className="mt-4 pt-3 border-t border-archive-gray-800">
                <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">
                  Artists:
                </span>
                <p className="text-archive-gray-400 text-xs mt-1">{label.artists_list}</p>
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
