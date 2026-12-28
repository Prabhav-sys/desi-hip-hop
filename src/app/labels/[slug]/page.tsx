import { getSupabase, selectOne } from "@/db/supabase";
import type { Label } from "@/db/types";
import { notFound } from "next/navigation";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function LabelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const supabase = getSupabase();
  const label = await selectOne<Label>(
    supabase.from("labels").select("*").eq("slug", slug).maybeSingle()
  );

  if (!label) return notFound();

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
      <div className="flex items-center gap-2 text-archive-gray-500 text-xs mb-8">
        <Link href="/" className="hover:text-archive-accent transition-colors">Home</Link>
        <span>/</span>
        <Link href="/labels" className="hover:text-archive-accent transition-colors">Labels</Link>
        <span>/</span>
        <span className="text-archive-gray-300">{label.name}</span>
      </div>

      <div className="max-w-4xl">
        <div className="flex items-baseline gap-4 mb-4">
          {label.founded && (
            <span className="text-archive-accent text-xs font-mono">Est. {label.founded}</span>
          )}
          {label.status && (
            <span className={`text-[10px] tracking-wider uppercase font-mono ${label.status === "Active" ? "text-archive-green" : "text-archive-gray-500"}`}>
              {label.status}
            </span>
          )}
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-archive-white tracking-tight">
          {label.name}
        </h1>
        <div className="mt-4 h-px bg-gradient-to-r from-archive-accent/40 via-archive-gray-800 to-transparent" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          {label.city && (
            <div className="border border-archive-gray-800 bg-archive-dark p-4">
              <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">City</span>
              <p className="text-archive-white font-semibold mt-1">{label.city}</p>
            </div>
          )}
          {label.founders && (
            <div className="border border-archive-gray-800 bg-archive-dark p-4">
              <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">Founders</span>
              <p className="text-archive-white font-semibold mt-1">{label.founders}</p>
            </div>
          )}
          {label.parent_company && (
            <div className="border border-archive-gray-800 bg-archive-dark p-4">
              <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase">Parent Company</span>
              <p className="text-archive-white font-semibold mt-1">{label.parent_company}</p>
            </div>
          )}
        </div>

        {label.description && (
          <div className="mt-10">
            <h2 className="text-archive-white text-xl font-bold mb-3">Overview</h2>
            <p className="text-archive-gray-300 text-base leading-relaxed">{label.description}</p>
          </div>
        )}

        {label.artists_list && (
          <div className="mt-10">
            <h2 className="text-archive-white text-xl font-bold mb-3">Artists</h2>
            <div className="flex flex-wrap gap-2">
              {label.artists_list.split(",").map((artist) => (
                <span
                  key={artist.trim()}
                  className="px-3 py-1.5 border border-archive-gray-700 text-archive-gray-300 text-xs"
                >
                  {artist.trim()}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-16 border border-archive-gray-800 bg-archive-dark p-6">
          <p className="text-archive-gray-500 text-xs leading-relaxed">
            <span className="text-archive-accent font-semibold">NOTE:</span>{" "}
            Artist-label relationships are complex. This entry distinguishes between signed,
            managed, distributed, and associated artists where information is available.
          </p>
        </div>
      </div>
    </div>
  );
}
