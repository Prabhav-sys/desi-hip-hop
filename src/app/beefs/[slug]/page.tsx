import { getSupabase, selectOne } from "@/db/supabase";
import type { Beef } from "@/db/types";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ConfidenceBadge } from "@/components/ConfidenceBadge";

export const dynamic = "force-dynamic";

export default async function BeefPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const supabase = getSupabase();
  const beef = await selectOne<Beef>(
    supabase.from("beefs").select("*").eq("slug", slug).maybeSingle()
  );

  if (!beef) return notFound();

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
      <div className="flex items-center gap-2 text-archive-gray-500 text-xs mb-8">
        <Link href="/" className="hover:text-archive-accent transition-colors">Home</Link>
        <span>/</span>
        <Link href="/beefs" className="hover:text-archive-accent transition-colors">Beefs</Link>
        <span>/</span>
        <span className="text-archive-gray-300">{beef.title}</span>
      </div>

      <div className="max-w-4xl">
        <div className="flex flex-wrap items-baseline gap-3 mb-4">
          {beef.type && (
            <span className="text-archive-red text-[10px] tracking-wider uppercase font-mono border border-archive-red/30 px-2 py-0.5">
              {beef.type}
            </span>
          )}
          {beef.status && (
            <span className="text-archive-gray-500 text-[10px] tracking-wider uppercase">
              Status: {beef.status}
            </span>
          )}
          <ConfidenceBadge level={beef.confidence} />
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-archive-white tracking-tight">
          {beef.title}
        </h1>

        <div className="mt-4 h-px bg-gradient-to-r from-archive-red/40 via-archive-gray-800 to-transparent" />

        {/* Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
          {beef.participants && (
            <div className="border border-archive-gray-800 bg-archive-dark p-4">
              <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">Participants</span>
              <p className="text-archive-white font-semibold mt-1">{beef.participants}</p>
            </div>
          )}
          {beef.start_date && (
            <div className="border border-archive-gray-800 bg-archive-dark p-4">
              <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">Period</span>
              <p className="text-archive-white font-semibold mt-1">
                {beef.start_date}{beef.end_date ? ` – ${beef.end_date}` : ""}
              </p>
            </div>
          )}
        </div>

        {beef.context && (
          <div className="mt-10">
            <h2 className="text-archive-white text-xl font-bold mb-3">Context</h2>
            <p className="text-archive-gray-300 text-base leading-relaxed">{beef.context}</p>
          </div>
        )}

        {beef.trigger_event && (
          <div className="mt-10">
            <h2 className="text-archive-white text-xl font-bold mb-3">Trigger</h2>
            <p className="text-archive-gray-300 text-base leading-relaxed">{beef.trigger_event}</p>
          </div>
        )}

        {beef.tracks && (
          <div className="mt-10">
            <h2 className="text-archive-white text-xl font-bold mb-3">Tracks Involved</h2>
            <p className="text-archive-gray-300 text-base leading-relaxed">{beef.tracks}</p>
          </div>
        )}

        {beef.resolution && (
          <div className="mt-10">
            <h2 className="text-archive-white text-xl font-bold mb-3">Resolution</h2>
            <p className="text-archive-gray-300 text-base leading-relaxed">{beef.resolution}</p>
          </div>
        )}

        <div className="mt-16 border border-archive-gray-800 bg-archive-dark p-6">
          <p className="text-archive-gray-500 text-xs leading-relaxed">
            <span className="text-archive-accent font-semibold">EDITORIAL NOTE:</span>{" "}
            This entry documents a public conflict as a historical event. The archive
            separates documented facts from community interpretation. Claims are attributed
            to their sources where possible.
          </p>
        </div>
      </div>
    </div>
  );
}
