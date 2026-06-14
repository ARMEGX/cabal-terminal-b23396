import type { Metadata } from "next";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Contact — CABAL Terminal",
  description:
    "Get in touch with the CABAL Terminal team. Email us at hello@cabalterminal.app.",
  openGraph: {
    title: "Contact — CABAL Terminal",
    description: "Get in touch with the CABAL Terminal team.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact — CABAL Terminal",
    description: "Get in touch with the CABAL Terminal team.",
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main">
        {/* Hero band */}
        <section className="py-[var(--design-section-y)]">
          <div className="mx-auto max-w-[var(--design-container)] px-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[--design-muted]">
              contact
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[--design-ink] sm:text-5xl">
              Talk to us.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[--design-muted]">
              We read every message and reply within 1–2 business days.
            </p>
          </div>
        </section>

        {/* Email card */}
        <section className="pb-[var(--design-section-y)]">
          <div className="mx-auto max-w-[var(--design-container)] px-6">
            <div
              className="rounded-md border border-[--design-rule] bg-[--design-surface] p-8 sm:p-10"
              style={{ transform: "rotate(-0.3deg)" }}
            >
              <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
                {/* Left: details */}
                <div className="max-w-lg">
                  <h2 className="font-display text-2xl font-bold text-[--design-ink]">
                    Get in touch
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[--design-muted]">
                    The best way to reach the team is email. We read every
                    message and reply within 1–2 business days.
                  </p>

                  <a
                    href="mailto:hello@cabalterminal.app"
                    className="mt-6 inline-flex items-center gap-2 rounded-md bg-[--design-accent] px-5 py-3 font-mono text-sm font-medium text-[--design-primary] transition-colors hover:bg-[--design-accent]/80"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="M3 4a2 2 0 0 0-2 2v1.161l8.441 4.221a1.25 1.25 0 0 0 1.118 0L19 7.162V6a2 2 0 0 0-2-2H3Z" />
                      <path d="M19 8.839a2 2 0 0 1-1.244 1.852l-8.441 4.22a2.75 2.75 0 0 1-2.63 0L-1 10.69V16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.839Z" />
                    </svg>
                    hello@cabalterminal.app
                  </a>
                </div>

                {/* Right: checklist */}
                <div className="flex-shrink-0 sm:max-w-xs">
                  <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-[--design-accent]">
                    What to include
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {[
                      "What you were trying to do",
                      "What happened instead",
                      "Your browser + OS if it's a bug",
                      "A screenshot if you have one",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm leading-snug text-[--design-muted]"
                      >
                        <span
                          className="mt-0.5 inline-block h-1.5 w-1.5 flex-shrink-0 bg-[--design-accent]"
                          style={{
                            clipPath:
                              "polygon(0 0, 100% 15%, 100% 85%, 0 100%)",
                          }}
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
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