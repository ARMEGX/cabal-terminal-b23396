import type { Metadata } from "next";
import "@/lib/landing/tokens.css";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "About — CABAL Terminal",
  description:
    "CABAL Terminal started as a small tool to make a daily ritual easier. Simple, sharp, and fast.",
  openGraph: {
    title: "About — CABAL Terminal",
    description:
      "CABAL Terminal started as a small tool to make a daily ritual easier. Simple, sharp, and fast.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About — CABAL Terminal",
    description:
      "CABAL Terminal started as a small tool to make a daily ritual easier. Simple, sharp, and fast.",
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="bg-background py-[var(--design-section-y)]">
          <div className="mx-auto max-w-[var(--design-container)] px-6">
            <div className="mx-auto max-w-2xl space-y-12">
              {/* Page title */}
              <div className="space-y-4">
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--design-accent)]">
                  // about
                </p>
                <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
                  About CABAL Terminal
                </h1>
              </div>

              {/* Divider */}
              <div className="h-px bg-border" />

              {/* Content */}
              <div className="space-y-6">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  CABAL Terminal started as a small tool to make a daily ritual
                  easier — and stuck around because the people using it kept
                  finding new ways to bend it to their craft.
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  It&apos;s built and maintained by a small team that cares about the
                  details. Simple, sharp, and fast — no analytics dashboards we
                  don&apos;t need, no five-step onboarding, no pop-ups asking you to
                  subscribe.
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-border" />

              {/* Contact */}
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Get in touch
                </h2>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  If something feels off, tell us. We read every email.
                </p>
                <div className="inline-flex items-center gap-3 rounded-md border border-border bg-card px-5 py-3 transition-colors hover:border-[var(--design-accent)]">
                  <span className="font-mono text-sm text-muted-foreground">
                    $
                  </span>
                  <a
                    href="mailto:hello@cabalterminal.app"
                    className="font-mono text-sm font-medium text-foreground underline decoration-[var(--design-accent)] underline-offset-4 transition-colors hover:text-[var(--design-accent)]"
                  >
                    hello@cabalterminal.app
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}