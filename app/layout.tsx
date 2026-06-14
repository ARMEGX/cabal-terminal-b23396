import type { Metadata } from "next";
import JsonLd from "./_seo/JsonLd";
import type { CSSProperties } from "react";
import "./globals.css";
import { activeFontPairing } from "@/lib/fonts";
import { ThemeProvider } from "@/components/theme-provider";
import { BuiltWithMoonshift } from "@/components/built-with-moonshift";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  title: {
    default: "CABAL Terminal",
    template: "%s · CABAL Terminal",
  },
  description: "AI-augmented token intelligence dashboard for Solana & Base — rank projects by risk, R:R, and execution readiness.",
  keywords: ["cabal","terminal","mode-selector","projects-grid","project-detail-drawer","filter-scan-controls","ai-agent-toggle","alerts-sidebar","settings-page","dashboard-overview"],
  openGraph: {
    title: "CABAL Terminal",
    description: "AI-augmented token intelligence dashboard for Solana & Base — rank projects by risk, R:R, and execution readiness.",
    siteName: "CABAL Terminal",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CABAL Terminal",
    description: "AI-augmented token intelligence dashboard for Solana & Base — rank projects by risk, R:R, and execution readiness.",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/icon.png",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Bridge family-specific CSS vars (e.g. --font-inter, --font-space-grotesk)
  // exposed by next/font's className-scope to ROLE-specific vars
  // (--font-display / --font-body / --font-mono) the rest of the app uses
  // through Tailwind's font-display / font-body / font-mono utilities.
  const fonts = activeFontPairing();
  const roleVars = {
    "--font-display": fonts.displayVar,
    "--font-body": fonts.bodyVar,
    "--font-mono": fonts.monoVar} as CSSProperties;
  return (
    <html lang="en" className={fonts.className} style={roleVars} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-body text-foreground antialiased">
        <JsonLd />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground">
          Skip to content
        </a>
        <ThemeProvider>
          {/* Page owns its own <header>/<main>/<footer> structure.
              Layout used to wrap children in <main id="main"> which created
              a nested-main HTML invariant violation (page.tsx already renders
              one), and browsers silently dropped the page's sibling <header>
              and <footer> elements because they ended up inside layout's
              <main>. Children render directly so the page's semantic regions
              survive the DOM. */}
          {children}
          <BuiltWithMoonshift />
        </ThemeProvider>
      </body>
    </html>
  );
}
