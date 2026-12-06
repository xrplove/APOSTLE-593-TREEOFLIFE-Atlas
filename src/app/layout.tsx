/**
 * Manifold Atlas
 * Concept and Design: David M. Berry, University of Sussex
 * Implemented with Claude Code 4.6
 */

import type { Metadata } from "next";
// Dark mode handled via useEffect in SettingsContext instead
import localFont from "next/font/local";
import "./globals.css";

// Self-hosted from src/app/fonts rather than next/font/google. The Google
// loader fetches the files at build time, and two production deploys failed
// when that fetch did. Latin subsets from Fontsource, pinned: Libre
// Baskerville 5.3.1, Source Serif 4 5.3.2, Inter 5.3.1. All three are under
// the SIL Open Font License; the licence text sits beside the files.
const libreBaskerville = localFont({
  src: [
    { path: "./fonts/libre-baskerville-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/libre-baskerville-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/libre-baskerville-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/libre-baskerville-700-italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-libre-baskerville",
  display: "swap",
});

// Variable files cover the whole weight range in one file each, so the 400-700
// the app asks for needs no separate cuts.
const sourceSerif = localFont({
  src: [
    { path: "./fonts/source-serif-4-variable-normal.woff2", weight: "200 900", style: "normal" },
    { path: "./fonts/source-serif-4-variable-italic.woff2", weight: "200 900", style: "italic" },
  ],
  variable: "--font-source-serif",
  display: "swap",
});

const inter = localFont({
  src: [
    { path: "./fonts/inter-variable-normal.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Manifold Atlas",
  description: "Comparative geometry of AI vector spaces. Vector-native methods for studying the manifold.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${libreBaskerville.variable} ${sourceSerif.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      {/* Dark mode class applied via SettingsContext useEffect */}
      <body className="font-body antialiased bg-ivory text-ink selection:bg-burgundy/20 selection:text-burgundy-900">
        {children}
      </body>
    </html>
  );
}
