"use client";

import Link from "next/link";

// Shown when a server component throws while rendering — most commonly when
// the Supabase database is unreachable (paused project, missing env vars,
// or tables not yet created). Without this boundary the visitor (and Vercel)
// only see a bare Next.js 500. The layout (nav/footer) stays intact.
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-[900px] mx-auto px-4 md:px-8 py-24 text-center">
      <p className="text-archive-accent text-[10px] tracking-[0.4em] uppercase font-semibold mb-4">
        Something went wrong
      </p>
      <h1 className="text-3xl md:text-4xl font-black text-archive-white tracking-tight mb-4">
        The archive could not be loaded
      </h1>
      <p className="text-archive-gray-400 text-sm max-w-xl mx-auto mb-10">
        This page reads from the database, and the database could not be
        reached right now. If this keeps happening, the site owner needs to
        check the Supabase project status and the{" "}
        <code className="text-archive-gray-200">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
        /{" "}
        <code className="text-archive-gray-200">SUPABASE_SERVICE_ROLE_KEY</code>{" "}
        settings on Vercel — see README.md in the repository.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="px-6 py-3 bg-archive-accent text-archive-black text-sm font-bold tracking-wide hover:bg-archive-accent-dim transition-colors"
        >
          Try again
        </button>
        <Link
          href="/"
          className="px-6 py-3 border border-archive-gray-700 text-archive-gray-200 text-sm font-bold tracking-wide hover:border-archive-accent transition-colors"
        >
          Go to homepage
        </Link>
      </div>
    </div>
  );
}
