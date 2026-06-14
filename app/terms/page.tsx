import type { Metadata } from "next";
import "@/lib/landing/tokens.css";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Terms — CABAL Terminal",
  description:
    "Terms of service for CABAL Terminal. AI-augmented token intelligence for Solana & Base.",
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main id="main">
        {/* Hero band */}
        <section className="border-b border-[var(--design-rule)] bg-[var(--design-paper)]">
          <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)]">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--design-accent)] mb-4">
              Legal
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--design-ink)] sm:text-5xl">
              Terms of Service
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-[var(--design-muted)]">
              Last updated: 2026
            </p>
          </div>
        </section>

        {/* Terms content */}
        <section className="bg-[var(--design-surface)]">
          <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)]">
            <div className="mx-auto max-w-3xl space-y-12">
              {/* Introduction */}
              <div className="space-y-4">
                <p className="text-base leading-relaxed text-[var(--design-ink)]">
                  Use CABAL Terminal is provided as-is. You can use it for
                  personal or commercial work. Don&apos;t abuse the service —
                  no automated scraping, no attempting to break the system, no
                  using it to harm others.
                </p>
              </div>

              {/* Account */}
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--design-ink)]">
                  Account
                </h2>
                <div className="space-y-3 text-base leading-relaxed text-[var(--design-muted)]">
                  <p>
                    You&apos;re responsible for activity under your account.
                    Keep your password private. If you suspect unauthorized
                    access, sign out and email us.
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--design-ink)]">
                  Content
                </h2>
                <div className="space-y-3 text-base leading-relaxed text-[var(--design-muted)]">
                  <p>
                    You own the entries and data you create. By using the
                    service you give us permission to store and serve your data
                    back to you.
                  </p>
                </div>
              </div>

              {/* Termination */}
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--design-ink)]">
                  Termination
                </h2>
                <div className="space-y-3 text-base leading-relaxed text-[var(--design-muted)]">
                  <p>
                    You can delete your account at any time. We may suspend
                    accounts that violate these terms.
                  </p>
                </div>
              </div>

              {/* No warranty */}
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--design-ink)]">
                  No Warranty
                </h2>
                <div className="space-y-3 text-base leading-relaxed text-[var(--design-muted)]">
                  <p>
                    The service is provided &ldquo;as is&rdquo; without
                    warranty of any kind. To the maximum extent permitted by
                    law, we&apos;re not liable for indirect damages.
                  </p>
                </div>
              </div>

              {/* Contact */}
              <div className="space-y-4 border-t border-[var(--design-rule)] pt-12">
                <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--design-ink)]">
                  Contact
                </h2>
                <div className="space-y-3 text-base leading-relaxed text-[var(--design-muted)]">
                  <p>
                    Questions?{" "}
                    <a
                      href="mailto:hello@cabalterminal.app"
                      className="font-medium text-[var(--design-accent)] underline underline-offset-4 transition-colors hover:text-[var(--design-ink)]"
                    >
                      hello@cabalterminal.app
                    </a>
                  </p>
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