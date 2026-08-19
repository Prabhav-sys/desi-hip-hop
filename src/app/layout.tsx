import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "DHH ARCHIVE — The History of Indian Hip-Hop",
  description:
    "The definitive digital archive and knowledge platform for Indian Hip-Hop. Explore artists, music, movements, scenes, battles, beefs, and the complete history of Desi Hip-Hop.",
  openGraph: {
    title: "DHH ARCHIVE",
    description: "The History of Indian Hip-Hop",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-archive-black text-archive-gray-200 antialiased min-h-screen">
        <div className="grain-overlay" aria-hidden="true" />
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
