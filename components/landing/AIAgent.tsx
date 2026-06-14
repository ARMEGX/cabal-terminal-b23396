"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { BlurFade } from "@/components/registry/magicui/blur-fade";


const AGENT_FEATURES = [
  {
    title: "Execution plans",
    desc: "Entry, stop, and target levels surfaced before you open a chart."},
  {
    title: "Risk bullets",
    desc: "Contract flags, LP unlock dates, holder concentration — one glance."},
  {
    title: "R:R labels",
    desc: "Every card annotated with a risk-reward grade, not just a number."}];

export default function AIAgent() {
  const [active, setActive] = useState(false);

  return (
    <section
      id="ai-agent"
      className="relative isolate overflow-hidden border-b border-[color:var(--design-rule)]"
    >
      {/* Photo backdrop */}
      <Image
        src="/landing/proof_bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      {/* Scrim */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-background/95 dark:bg-background/95"
      />

      <div className="relative z-10 mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <BlurFade inView inViewMargin="-10%">
          <div className="mb-3 flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[color:var(--cabal-accent)]">
              &gt; ai layer
            </span>
            <span className="inline-block h-px w-12 bg-[color:var(--design-rule)]" />
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[color:var(--design-ink)] lg:text-4xl">
            Turn on the agent.
            <br />
            <br />
            <span className="text-[color:var(--cabal-accent)]">Get the edge.</span>
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[color:var(--design-muted)]">
            Optional AI commentary layers execution plans and risk bullets on
            top of raw scores. Off by default — your call.
          </p>
        </BlurFade>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
          {/* Feature list */}
          <div className="space-y-5">
            {AGENT_FEATURES.map((feat, i) => (
              <BlurFade
                key={feat.title}
                inView
                inViewMargin="-10%"
                delay={0.05 + i * 0.08}
              >
                <div className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center font-mono text-[10px] font-bold"
                    style={{
                      borderRadius: "4px",
                      backgroundColor: "rgba(16, 185, 129, 0.12)",
                      color: "var(--design-accent)"}}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <span className="font-display text-sm font-semibold text-[color:var(--design-ink)]">
                      {feat.title}
                    </span>
                    <p className="mt-0.5 font-body text-xs leading-relaxed text-[color:var(--design-muted)]">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>

          {/* Toggle + preview */}
          <BlurFade inView inViewMargin="-10%" delay={0.15}>
            <div className="border border-[color:var(--design-rule)] bg-[color:var(--design-surface)] p-5" style={{ borderRadius: "var(--radius)" }}>
              {/* Toggle */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[color:var(--design-muted)]">
                  Agent commentary
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={active}
                  onClick={() => setActive(!active)}
                  className={`relative inline-flex h-6 w-11 items-center transition-colors ${
                    active
                      ? "bg-[color:var(--cabal-accent)]"
                      : "bg-[color:var(--design-rule)]"
                  }`}
                  style={{ borderRadius: "9999px" }}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      active ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              {/* Commentary preview */}
              <AnimatePresence>
                {active && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 space-y-3 border-t border-[color:var(--design-rule)] pt-4">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-[color:var(--design-accent)]" />
                        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[color:var(--design-accent)]">
                          agent active
                        </span>
                      </div>
                      {[
                        "Volume spike on aggregator — institutional flow detected.",
                        "Support zone at $0.38. Entry: $0.42. Stop: $0.31.",
                        "LP unlock T-14d — size position at 50% of normal."].map((line, i) => (
                        <motion.p
                          key={i}
                          initial={{ opacity: 0, x: -4 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 + i * 0.08 }}
                          className="flex items-start gap-2 font-body text-xs leading-relaxed text-[color:var(--design-ink)]/70"
                        >
                          <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-[color:var(--design-accent)]" />
                          {line}
                        </motion.p>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {!active && (
                <p className="mt-4 font-mono text-[11px] text-[color:var(--design-muted)]/50">
                  Toggle on to see AI commentary on cards and in detail views.
                </p>
              )}
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
