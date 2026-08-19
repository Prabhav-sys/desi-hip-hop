import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-archive-gray-800 bg-archive-dark mt-32">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-archive-accent font-black text-xl tracking-tighter">
                DHH
              </span>
              <span className="text-archive-gray-400 font-light text-xs tracking-[0.3em] uppercase">
                Archive
              </span>
            </div>
            <p className="text-archive-gray-500 text-sm leading-relaxed">
              The definitive digital archive of Indian Hip-Hop. Documenting the
              history, culture, and evolution of DHH.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-archive-gray-300 text-[11px] tracking-[0.2em] uppercase font-semibold mb-4">
              Explore
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Timeline", href: "/timeline" },
                { label: "Artists", href: "/artists" },
                { label: "Music", href: "/music" },
                { label: "Scenes", href: "/scenes" },
                { label: "Movements", href: "/movements" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-archive-gray-500 hover:text-archive-accent text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Database */}
          <div>
            <h4 className="text-archive-gray-300 text-[11px] tracking-[0.2em] uppercase font-semibold mb-4">
              Database
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Labels", href: "/labels" },
                { label: "Battles", href: "/battles" },
                { label: "Beefs", href: "/beefs" },
                { label: "Archive", href: "/archive" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-archive-gray-500 hover:text-archive-accent text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* About */}
          <div>
            <h4 className="text-archive-gray-300 text-[11px] tracking-[0.2em] uppercase font-semibold mb-4">
              About
            </h4>
            <p className="text-archive-gray-500 text-sm leading-relaxed mb-3">
              This archive is built on source-backed research. Every historical
              claim is traced to documented evidence.
            </p>
            <p className="text-archive-gray-600 text-xs">
              Content is continuously expanding.
            </p>
          </div>
        </div>

        <div className="border-t border-archive-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-archive-gray-600 text-xs tracking-wider">
            DHH ARCHIVE — A structured record of Indian Hip-Hop
          </p>
          <p className="text-archive-gray-700 text-xs">
            Not a ranking. Not an opinion. An archive.
          </p>
        </div>
      </div>
    </footer>
  );
}
