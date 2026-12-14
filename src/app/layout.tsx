import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { Anton, Space_Grotesk, Permanent_Marker } from "next/font/google";
import "./globals.css";
import "./theme-it.css";
import PageTransition from "@/components/PageTransition";
import { POSTER, THEME, THEME_COLOR } from "@/lib/theme";

const display = Anton({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Space_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const marker = Permanent_Marker({ weight: "400", subsets: ["latin"], variable: "--font-marker", display: "swap" });

export const metadata: Metadata = {
  title: "Shijin P — Full Stack Web Developer",
  description:
    "Portfolio of Shijin P, a MERN stack developer from Malappuram, Kerala building full-stack web apps with React, Next.js, Node.js, Express, MongoDB and MySQL.",
};

export const viewport: Viewport = {
  themeColor: THEME_COLOR,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning only ignores attribute differences on these two tags
    // (browser extensions like ColorZilla or Grammarly inject attributes there before React loads).
    // Mismatches inside the page are still reported.
    <html
      lang="en"
      data-theme={THEME}
      className={`${display.variable} ${body.variable} ${marker.variable}`}
      // the poster every CSS rule uses (loader, hero blur, profile card, wanted poster)
      style={{ "--poster": `url("${POSTER.src}")` } as CSSProperties}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        {children}
        {/* after the page, so the new page has set itself up before the wipe lifts */}
        <PageTransition />
      </body>
    </html>
  );
}
