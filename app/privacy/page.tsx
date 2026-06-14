import type { Metadata } from "next";
import "@/lib/landing/tokens.css";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Privacy — CABAL Terminal",
  description:
    "How CABAL Terminal handles your data. We store only what's required and never sell your information.",
  openGraph: {
    title: "Privacy — CABAL Terminal",
    description:
      "How CABAL Terminal handles your data. We store only what's required and never sell your information.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy — CABAL Terminal",
    description:
      "How CABAL Terminal handles your data. We store only what's required and never sell your information.",
  },
};

const sections = [
  {
    title: "What we collect",
    body: "CABAL Terminal stores only what's required to operate your account: your email address, a hashed password, and the entries you create. We don't run third-party analytics in the browser and we don't sell data.",
  },
  {
    title: "Where it lives",
    body: "Account data sits in a managed Turso (libSQL) database; the app runs on Vercel. Backups are retained for 30 days. Stock imagery on the marketing site is sourced from Pexels and served from this domain.",
  },
  {
    title: "Your rights",
    body: (
      <>
        Email{" "}
        <a
          href="mailto:hello@cabalterminal.app"
          className="text-[--design-tertiary] underline underline-offset-4 transition-colors hover:text-[--design-tertiary]/80"
        >
          hello@cabalterminal.app
        </a>{" "}
        to export your data or delete your account. We'll act within 14 days.
      </>
    ),
  },
  {
    title: "Cookies",
    body: "A single session cookie is used to keep you signed in. No tracking cookies, no third-party trackers.",
  },
  {
    title: "Changes",
    body: "If the policy changes materially, we'll surface a notice in the app before the new policy takes effect.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main id="main" className="min-h-screen">
        {/* Hero band */}
        <section className="relative overflow-hidden border-b border-[--design-rule] bg-[--design-paper] py-[var(--design-section-y)]">
          {/* Subtle grid / scanline accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 39px, var(--design-ink) 39px, var(--design-ink) 40px)",
            }}
          />
          <div className="mx-auto max-w-[var(--design-container)] px-6">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[--design-muted]">
              Legal
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-[--design-ink] sm:text-5xl">
              Privacy
            </h1>
            <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-[--design-secondary-foreground] sm:text-lg">
              How we handle your data.
            </p>
          </div>
        </section>

        {/* Policy content */}
        <section className="py-[var(--design-section-y)]">
          <div className="mx-auto max-w-[var(--design-container)] px-6">
            <div className="mx-auto max-w-3xl space-y-12">
              {/* Last-updated badge */}
              <div className="flex items-center gap-3">
                <span className="inline-block rounded-sm bg-[--design-tertiary]/10 px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-[--design-tertiary]">
                  Last updated
                </span>
                <span className="font-mono text-sm tabular-nums text-[--design-muted]">
                  2026
                </span>
              </div>

              {/* Sections */}
              {sections.map((section) => (
                <div
                  key={section.title}
                  className="group relative border-l-2 border-[--design-rule] pl-6 transition-colors hover:border-[--design-tertiary]"
                >
                  <h2 className="font-display text-xl font-bold tracking-tight text-[--design-ink] sm:text-2xl">
                    {section.title}
                  </h2>
                  <p className="mt-3 font-body text-base leading-relaxed text-[--design-secondary-foreground]">
                    {section.body}
                  </p>
                </div>
              ))}

              {/* Terminal-style divider */}
              <div
                aria-hidden="true"
                className="flex items-center gap-4 pt-4"
              >
                <div className="h-px flex-1 bg-[--design-rule]" />
                <span className="font-mono text-xs tracking-widest text-[--design-muted]">
                  END OF POLICY
                </span>
                <div className="h-px flex-1 bg-[--design-rule]" />
              </div>

              {/* Contact prompt */}
              <div className="rounded-sm border border-[--design-rule] bg-[--design-surface] p-6">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-[--design-tertiary]">
                  Questions?
                </p>
                <p className="mt-2 font-body text-sm leading-relaxed text-[--design-secondary-foreground]">
                  Reach out at{" "}
                  <a
                    href="mailto:hello@cabalterminal.app"
                    className="font-medium text-[--design-tertiary] underline underline-offset-4 transition-colors hover:text-[--design-tertiary]/80"
                  >
                    hello@cabalterminal.app
                  </a>{" "}
                  and we'll get back to you.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}