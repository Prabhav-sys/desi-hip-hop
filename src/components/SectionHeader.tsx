import Link from "next/link";

export function SectionHeader({
  label,
  title,
  href,
  className = "",
}: {
  label?: string;
  title: string;
  href?: string;
  className?: string;
}) {
  return (
    <div className={`mb-8 ${className}`}>
      {label && (
        <p className="text-archive-accent text-[10px] tracking-[0.3em] uppercase font-semibold mb-2">
          {label}
        </p>
      )}
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-archive-white text-2xl md:text-3xl font-bold tracking-tight leading-none">
          {title}
        </h2>
        {href && (
          <Link
            href={href}
            className="text-archive-gray-500 hover:text-archive-accent text-[11px] tracking-[0.15em] uppercase font-medium transition-colors whitespace-nowrap"
          >
            View All →
          </Link>
        )}
      </div>
      <div className="mt-3 h-px bg-gradient-to-r from-archive-accent/40 via-archive-gray-800 to-transparent" />
    </div>
  );
}
