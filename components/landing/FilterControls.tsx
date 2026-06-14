"use client";

import { motion } from "motion/react";
import { BlurFade } from "@/components/registry/magicui/blur-fade";

const CHAINS = [
  { id: "solana", label: "Solana", color: "#9945FF" },
  { id: "base", label: "Base", color: "#0052FF" }];

const RISK_BANDS = ["All", "Green", "Yellow", "Brown", "Red"];

const TIME_WINDOWS = ["1h", "24h", "7d", "30d"];

export default function FilterControls() {
  return (
    <section className="border-b border-[color:var(--design-rule)] bg-background">
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <BlurFade inView inViewMargin="-10%">
          <div className="mb-3 flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[color:var(--cabal-accent)]">
              &gt; filter controls
            </span>
            <span className="inline-block h-px w-12 bg-[color:var(--design-rule)]" />
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[color:var(--design-ink)] lg:text-4xl">
            Cut the noise.
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[color:var(--design-muted)]">
            Chain, risk band, liquidity floor, time window — one scan, all the
            filters that matter.
          </p>
        </BlurFade>

        {/* Filter bar mockup */}
        <BlurFade inView inViewMargin="-10%" delay={0.1}>
          <div className="mt-10 space-y-4 border border-[color:var(--design-rule)] bg-[color:var(--design-surface)] p-5" style={{ borderRadius: "var(--radius)" }}>
            {/* Row 1: Chain + Risk band */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[color:var(--design-muted)]">
                Chain
              </span>
              {CHAINS.map((chain, i) => (
                <motion.span
                  key={chain.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                  className="inline-flex items-center gap-1.5 border border-[color:var(--design-rule)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors"
                  style={{
                    borderRadius: "var(--radius)",
                    color: chain.color,
                    borderColor: `${chain.color}30`,
                    backgroundColor: `${chain.color}10`}}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: chain.color }}
                  />
                  {chain.label}
                </motion.span>
              ))}

              <span className="mx-2 h-4 w-px bg-[color:var(--design-rule)]" />

              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[color:var(--design-muted)]">
                Risk
              </span>
              {RISK_BANDS.map((band, i) => (
                <motion.span
                  key={band}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                  className={`inline-flex items-center border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                    i === 0
                      ? "border-[color:var(--cabal-accent)]/30 bg-[color:var(--cabal-accent)]/10 text-[color:var(--cabal-accent)]"
                      : "border-[color:var(--design-rule)] text-[color:var(--design-muted)]"
                  }`}
                  style={{ borderRadius: "var(--radius)" }}
                >
                  {band}
                </motion.span>
              ))}
            </div>

            {/* Row 2: Liquidity + Time + Run Scan */}
            <div className="flex flex-wrap items-center gap-4 border-t border-[color:var(--design-rule)] pt-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[color:var(--design-muted)]">
                  Min liq
                </span>
                <div className="flex items-center gap-2">
                  <div className="h-1 w-24 overflow-hidden rounded-full bg-[color:var(--design-rule)]">
                    <div
                      className="h-full rounded-full bg-[color:var(--cabal-accent)]"
                      style={{ width: "40%" }}
                    />
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-[color:var(--design-ink)]">
                    $500K
                  </span>
                </div>
              </div>

              <span className="h-4 w-px bg-[color:var(--design-rule)]" />

              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[color:var(--design-muted)]">
                  Window
                </span>
                <div className="flex gap-1">
                  {TIME_WINDOWS.map((tw, i) => (
                    <motion.span
                      key={tw}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                      className={`inline-flex px-2.5 py-1 font-mono text-[11px] tabular-nums transition-colors ${
                        i === 1
                          ? "bg-[color:var(--cabal-accent)]/10 text-[color:var(--cabal-accent)]"
                          : "text-[color:var(--design-muted)]"
                      }`}
                      style={{ borderRadius: "4px" }}
                    >
                      {tw}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="ml-auto">
                <motion.button
                  type="button"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="inline-flex items-center gap-2 bg-[color:var(--cabal-accent)] px-5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[color:var(--cabal-accent-fg)] transition-opacity hover:opacity-90"
                  style={{ borderRadius: "var(--radius)" }}
                >
                  Run scan
                  <span className="text-[10px]">→</span>
                </motion.button>
              </div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
