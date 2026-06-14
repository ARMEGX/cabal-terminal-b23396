"use client";

import { motion } from "motion/react";
import { BlurFade } from "@/components/registry/magicui/blur-fade";

const SECURITY_PANEL = [
  { label: "Liquidity", value: "$24.1M", status: "green" },
  { label: "Holders", value: "142,309", status: "green" },
  { label: "Contract", value: "Verified", status: "green" },
  { label: "Creator", value: "Known deployer", status: "amber" }];

const RR_PANEL = {
  entry: "$0.42",
  target: "$1.35",
  stop: "$0.31",
  rr: "3.2 : 1"};

const AI_BULLETS = [
  "Volume spike on Jupiter aggregator suggests institutional accumulation phase.",
  "Support holding at $0.38 — clean entry zone with tight invalidation.",
  "Risk: LP unlock in 14 days could create sell pressure. Size accordingly."];

export default function DetailDrawer() {
  return (
    <section className="border-b border-[color:var(--design-rule)] bg-[color:var(--design-surface)]">
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <BlurFade inView inViewMargin="-10%">
          <div className="mb-3 flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[color:var(--cabal-accent)]">
              &gt; project detail
            </span>
            <span className="inline-block h-px w-12 bg-[color:var(--design-rule)]" />
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[color:var(--design-ink)] lg:text-4xl">
            Inside a project.
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[color:var(--design-muted)]">
            Click any card to open the full breakdown — security, R:R, social
            signals, and AI commentary.
          </p>
        </BlurFade>

        {/* Drawer mockup */}
        <BlurFade inView inViewMargin="-10%" delay={0.1}>
          <div className="mt-10 overflow-hidden border border-[color:var(--design-rule)] bg-background" style={{ borderRadius: "var(--radius)" }}>
            {/* Drawer header */}
            <div className="flex items-center justify-between border-b border-[color:var(--design-rule)] px-5 py-3">
              <div className="flex items-center gap-3">
                <span className="font-display text-base font-bold text-[color:var(--design-ink)]">
                  $JUP
                </span>
                <span className="font-body text-sm text-[color:var(--design-muted)]">
                  Jupiter Exchange
                </span>
                <span
                  className="font-mono text-[9px] uppercase tracking-[0.2em] px-1.5 py-0.5"
                  style={{
                    borderRadius: "2px",
                    backgroundColor: "rgba(153, 69, 255, 0.15)",
                    color: "#b57aff"}}
                >
                  solana
                </span>
              </div>
              <span
                className="font-mono text-[10px] uppercase tracking-[0.2em] px-2 py-1"
                style={{
                  borderRadius: "2px",
                  backgroundColor: "rgba(34, 197, 94, 0.15)",
                  color: "var(--cabal-green)"}}
              >
                green
              </span>
            </div>

            {/* Thesis */}
            <div className="border-b border-[color:var(--design-rule)] px-5 py-4">
              <p className="font-body text-sm leading-relaxed text-[color:var(--design-ink)]/80">
                Leading DEX aggregator on Solana with deep liquidity and
                consistent volume. Low rug risk, high holder count. Strong
                community and transparent team.
              </p>
            </div>

            {/* Two-column detail */}
            <div className="grid divide-y divide-[color:var(--design-rule)] md:grid-cols-2 md:divide-x md:divide-y-0">
              {/* Security */}
              <div className="px-5 py-4">
                <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-[color:var(--design-muted)]">
                  Security & Rug Risk
                </h3>
                <div className="space-y-2">
                  {SECURITY_PANEL.map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 + i * 0.06, duration: 0.4 }}
                      className="flex items-center justify-between"
                    >
                      <span className="font-body text-xs text-[color:var(--design-muted)]">
                        {item.label}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs tabular-nums text-[color:var(--design-ink)]">
                          {item.value}
                        </span>
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{
                            backgroundColor: `var(--cabal-${item.status})`}}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* R:R + Execution */}
              <div className="px-5 py-4">
                <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-[color:var(--design-muted)]">
                  R:R & Execution
                </h3>
                <div className="space-y-2">
                  {[
                    { label: "Entry", value: RR_PANEL.entry },
                    { label: "Target", value: RR_PANEL.target },
                    { label: "Stop loss", value: RR_PANEL.stop }].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 + i * 0.06, duration: 0.4 }}
                      className="flex items-center justify-between"
                    >
                      <span className="font-body text-xs text-[color:var(--design-muted)]">
                        {item.label}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[color:var(--design-ink)]">
                        {item.value}
                      </span>
                    </motion.div>
                  ))}
                  <div className="mt-2 flex items-center justify-between border-t border-[color:var(--design-rule)] pt-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--design-muted)]">
                      R:R ratio
                    </span>
                    <span className="font-mono text-base font-bold tabular-nums text-[color:var(--cabal-accent)]">
                      {RR_PANEL.rr}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Commentary */}
            <div className="border-t border-[color:var(--design-rule)] bg-[color:var(--design-surface)] px-5 py-4">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[color:var(--design-accent)]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[color:var(--design-accent)]">
                  AI agent commentary
                </span>
              </div>
              <ul className="space-y-2">
                {AI_BULLETS.map((bullet, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -6 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.08, duration: 0.4 }}
                    className="flex items-start gap-2"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[color:var(--design-accent)]" />
                    <span className="font-body text-xs leading-relaxed text-[color:var(--design-ink)]/75">
                      {bullet}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
