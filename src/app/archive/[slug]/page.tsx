import { getSupabase, selectOne } from "@/db/supabase";
import type { Story } from "@/db/types";
import { notFound } from "next/navigation";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const supabase = getSupabase();
  const story = await selectOne<Story>(
    supabase.from("stories").select("*").eq("slug", slug).maybeSingle()
  );

  if (!story) return notFound();

  return (
    <div className="max-w-[900px] mx-auto px-4 md:px-8 py-12">
      <div className="flex items-center gap-2 text-archive-gray-500 text-xs mb-8">
        <Link href="/" className="hover:text-archive-accent transition-colors">Home</Link>
        <span>/</span>
        <Link href="/archive" className="hover:text-archive-accent transition-colors">Archive</Link>
        <span>/</span>
        <span className="text-archive-gray-300">{story.title}</span>
      </div>

      <article>
        {story.era && (
          <span className="text-archive-accent text-[10px] tracking-[0.4em] uppercase font-mono">
            {story.era}
          </span>
        )}
        {story.chapter && (
          <span className="text-archive-gray-500 text-[10px] tracking-wider uppercase ml-4">
            Chapter {String(story.chapter).padStart(2, "0")}
          </span>
        )}

        <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-archive-white tracking-tight mt-3 leading-tight">
          {story.title}
        </h1>

        {story.subtitle && (
          <p className="text-archive-gray-400 text-lg mt-4 leading-relaxed">
            {story.subtitle}
          </p>
        )}

        <div className="mt-6 h-px bg-gradient-to-r from-archive-accent/40 via-archive-gray-800 to-transparent" />

        {story.content && (
          <div className="mt-10 text-archive-gray-300 text-base leading-[1.8] whitespace-pre-line">
            {story.content}
          </div>
        )}

        <div className="mt-16 border border-archive-gray-800 bg-archive-dark p-6">
          <p className="text-archive-gray-500 text-xs leading-relaxed">
            <span className="text-archive-accent font-semibold">NOTE:</span>{" "}
            This story is part of a continuously expanding editorial series. Content
            is based on documented sources and will be updated as research progresses.
          </p>
        </div>
      </article>
    </div>
  );
}
