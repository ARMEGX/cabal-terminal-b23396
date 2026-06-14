"use client";

import { BlurFade } from "@/components/registry/magicui/blur-fade";
import { Marquee } from "@/components/registry/magicui/marquee";

const SCAN_MODES = [
  {
    id: "solana-scalps",
    label: "Solana Scalps",
    desc: "Fast entries on trending Solana tokens"},
  {
    id: "base-scalps",
    label: "Base Scalps",
    desc: "Momentum plays on Base chain"},
  {
    id: "utility-swings",
    label: "Utility Swings",
    desc: "Medium-term utility token positions"},
  {
    id: "kol-watchlist",
    label: "KOL Watchlist",
    desc: "Track wallets and smart money flows"},
  {
    id: "rug-filter",
    label: "Rug Filter",
    desc: "Flag high-risk contracts before entry"},
  {
    id: "mixed-scan",
    label: "Mixed Scan",
    desc: "Full universe, all chains, all risk bands"}];

function ModePill({
  mode}: {
  mode: (typeof SCAN_MODES)[number];
}) {
  return (
    <div className="group flex shrink-0 items-center gap-4 border border-[color:var(--design-rule)] bg-[color:var(--design-surface)] px-5 py-3 transition-colors hover:border-[color:var(--cabal-accent)]/30 hover:bg-[color:var(--design-surface)]/80" style={{ borderRadius: "var(--radius)" }}>
      <span
        className="h-4 w-0.5 shrink-0 rounded-full"
        style={{ backgroundColor: "var(--cabal-accent)" }}
      />
      <span className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-[color:var(--design-ink)]">
        {mode.label}
      </span>
      <span className="hidden text-[color:var(--design-muted)] font-body text-sm sm:inline">
        {mode.desc}
      </span>
    </div>
  );
}

export default function ScanModes() {
  return (
    <section
      id="scan-modes"
      className="border-b border-[color:var(--design-rule)] bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <BlurFade inView inViewMargin="-10%">
          <div className="mb-3 flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[color:var(--cabal-accent)]">
              &gt; six scan modes
            </span>
            <span className="inline-block h-px w-12 bg-[color:var(--design-rule)]" />
            <span className="inline-block h-2 w-2 animate-blink-cursor rounded-sm bg-[color:var(--cabal-accent)]" />
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[color:var(--design-ink)] lg:text-4xl">
            Pick your lens.
          </h2>
          <p className="mt-3 max-w-lg text-[color:var(--design-muted)] text-sm leading-relaxed">
            Each mode filters the project universe by chain, risk profile, and
            strategy. Switch any time.
          </p>
        </BlurFade>

        <div className="mt-10">
          <BlurFade inView inViewMargin="-10%" delay={0.1}>
            <Marquee
              pauseOnHover
              className="[--duration:32s] [--gap:0.75rem]"
              repeat={2}
            >
              {SCAN_MODES.map((mode) => (
                <ModePill key={mode.id} mode={mode} />
              ))}
            </Marquee>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
