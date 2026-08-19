"use client";

import Link from "next/link";
import { useState } from "react";

const mainNav = [
  { label: "TIMELINE", href: "/timeline" },
  { label: "ARTISTS", href: "/artists" },
  { label: "MUSIC", href: "/music" },
  { label: "SCENES", href: "/scenes" },
  { label: "MOVEMENTS", href: "/movements" },
  { label: "BATTLES", href: "/battles" },
  { label: "BEEFS", href: "/beefs" },
  { label: "LABELS", href: "/labels" },
  { label: "ARCHIVE", href: "/archive" },
];

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-archive-black/95 backdrop-blur-sm border-b border-archive-gray-800">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 group"
            >
              <span className="text-archive-accent font-black text-lg tracking-tighter">
                DHH
              </span>
              <span className="text-archive-gray-300 font-light text-xs tracking-[0.3em] uppercase hidden sm:inline">
                Archive
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-1.5 text-[11px] tracking-[0.15em] font-medium text-archive-gray-400 hover:text-archive-white transition-colors uppercase"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-archive-gray-400 hover:text-archive-white transition-colors"
                aria-label="Search"
              >
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </button>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 text-archive-gray-400 hover:text-archive-white transition-colors lg:hidden"
                aria-label="Menu"
              >
                {menuOpen ? (
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                ) : (
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M3 12h18M3 6h18M3 18h18" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="border-t border-archive-gray-800 bg-archive-dark">
            <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-4">
              <form
                action="/search"
                method="GET"
                className="flex items-center gap-3"
              >
                <svg
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  className="text-archive-gray-500 shrink-0"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  type="text"
                  name="q"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search artists, songs, albums, cities, movements, moments..."
                  className="flex-1 bg-transparent text-archive-white placeholder-archive-gray-500 text-sm outline-none"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="text-archive-gray-500 hover:text-archive-white text-xs uppercase tracking-wider"
                >
                  ESC
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-archive-gray-800 bg-archive-dark">
            <div className="max-w-[1400px] mx-auto px-4 py-4 flex flex-col gap-1">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-3 text-xs tracking-[0.2em] font-medium text-archive-gray-300 hover:text-archive-accent hover:bg-archive-gray-900 transition-colors uppercase rounded"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
      {/* Spacer */}
      <div className="h-14 md:h-16" />
    </>
  );
}
