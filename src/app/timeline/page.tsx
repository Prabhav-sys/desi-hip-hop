import { getSupabase, selectAll } from "@/db/supabase";
import type { TimelineEvent } from "@/db/types";
import Link from "next/link";
import { ConfidenceBadge } from "@/components/ConfidenceBadge";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Timeline — DHH Archive",
  description: "The comprehensive historical timeline of Indian Hip-Hop.",
};

const eras = [
  { label: "1990s", start: 1990, end: 1999 },
  { label: "2000s", start: 2000, end: 2009 },
  { label: "2010–2015", start: 2010, end: 2015 },
  { label: "2016–2019", start: 2016, end: 2019 },
  { label: "2020s", start: 2020, end: 2029 },
];

export default async function TimelinePage() {
  const supabase = getSupabase();
  const events = await selectAll<TimelineEvent>(
    supabase.from("timeline_events").select("*").order("year", { ascending: true })
  );

  // Group by year
  const groupedByYear: Record<number, TimelineEvent[]> = {};
  for (const event of events) {
    if (!groupedByYear[event.year]) {
      groupedByYear[event.year] = [];
    }
    groupedByYear[event.year].push(event);
  }

  const years = Object.keys(groupedByYear)
    .map(Number)
    .sort((a, b) => a - b);

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12">
      {/* Header */}
      <div className="mb-12">
        <p className="text-archive-accent text-[10px] tracking-[0.4em] uppercase font-semibold mb-3">
          Explore
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-archive-white tracking-tight">
          The History of
          <br />
          Indian Hip-Hop
        </h1>
        <p className="text-archive-gray-400 text-sm mt-3 max-w-2xl">
          A chronological record of significant moments, releases, and
          developments in Indian Hip-Hop. This timeline is based on documented
          events with source confidence indicators.
        </p>
        <div className="mt-4 h-px bg-gradient-to-r from-archive-accent/40 via-archive-gray-800 to-transparent" />
      </div>

      {/* Era Navigation */}
      <div className="flex flex-wrap items-center gap-0 mb-12 overflow-x-auto pb-2">
        {eras.map((era, i) => (
          <div key={era.label} className="flex items-center">
            <a
              href={`#era-${era.start}`}
              className="px-4 py-2 text-xs tracking-wider font-mono text-archive-gray-400 hover:text-archive-accent transition-colors whitespace-nowrap"
            >
              {era.label}
            </a>
            {i < eras.length - 1 && (
              <div className="w-8 md:w-16 h-px bg-archive-gray-700" />
            )}
          </div>
        ))}
      </div>

      {/* Category Legend */}
      <div className="flex flex-wrap gap-3 mb-12">
        {[
          "ORIGIN",
          "ARTIST",
          "SONG",
          "ALBUM",
          "CREW",
          "LABEL",
          "EVENT",
          "MAINSTREAM",
          "INDUSTRY",
        ].map((cat) => (
          <span
            key={cat}
            className="px-3 py-1 border border-archive-gray-700 text-archive-gray-500 text-[9px] tracking-[0.15em] uppercase font-mono"
          >
            {cat}
          </span>
        ))}
      </div>

      {/* Timeline */}
      <div className="pl-8 timeline-line space-y-12">
        {years.map((year) => (
          <div key={year} id={`era-${year}`} className="relative">
            {/* Year marker */}
            <div className="absolute -left-8 top-0 flex items-center">
              <div className="w-4 h-4 bg-archive-accent rounded-full border-4 border-archive-black" />
            </div>

            <div className="pl-4">
              <h2 className="text-archive-accent font-black text-3xl md:text-4xl tracking-tighter mb-6">
                {year}
              </h2>
              <div className="space-y-4">
                {groupedByYear[year].map((event) => (
                  <div
                    key={event.id}
                    className="border border-archive-gray-800 bg-archive-dark hover:border-archive-gray-700 transition-colors p-5"
                  >
                    <div className="flex flex-wrap items-baseline gap-3 mb-2">
                      <span className="text-archive-gray-600 text-[10px] tracking-wider uppercase font-mono border border-archive-gray-700 px-2 py-0.5">
                        {event.type}
                      </span>
                      {event.location && (
                        <span className="text-archive-gray-500 text-xs">
                          📍 {event.location}
                        </span>
                      )}
                      <ConfidenceBadge level={event.confidence} />
                    </div>
                    <h3 className="text-archive-white font-bold text-base md:text-lg">
                      {event.title}
                    </h3>
                    {event.description && (
                      <p className="text-archive-gray-400 text-sm mt-2 leading-relaxed">
                        {event.description}
                      </p>
                    )}
                    {event.why_it_matters && (
                      <div className="mt-3 border-l-2 border-archive-accent/30 pl-3">
                        <p className="text-archive-gray-500 text-xs italic">
                          <span className="text-archive-accent not-italic font-semibold text-[10px] uppercase tracking-wider">
                            Why it matters:{" "}
                          </span>
                          {event.why_it_matters}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* End note */}
      <div className="mt-16 border border-archive-gray-800 bg-archive-dark p-6">
        <p className="text-archive-gray-500 text-xs leading-relaxed">
          <span className="text-archive-accent font-semibold">NOTE:</span> This
          timeline represents documented events only. Many historically
          significant moments may be missing due to insufficient documentation.
          The absence of an event does not imply it did not happen. Dates marked
          with lower confidence levels indicate ongoing research.
        </p>
      </div>
    </div>
  );
}
