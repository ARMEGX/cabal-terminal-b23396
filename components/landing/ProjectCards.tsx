"use client";

import { motion } from "motion/react";
import { BlurFade } from "@/components/registry/magicui/blur-fade";
import { BorderBeam } from "@/components/registry/magicui/border-beam";
import { NumberTicker } from "@/components/registry/magicui/number-ticker";
import { RiskRing } from "@/components/landing/RiskRing";

interface ProjectData {
  ticker: string;
  name: string;
  chain: "solana" | "base";
  score: number;
  band: "green" | "amber" | "brown" | "red";
  liquidity: string;
  mc: string;
  rugRisk: string;
  holders: string;
  rr: number;
}

const MOCK_PROJECTS: ProjectData[] = [
  {
    ticker: "$JUP",
    name: "Jupiter Exchange",
    chain: "solana",
    score: 87,
    band: "green",
    liquidity: "$24.1M",
    mc: "$1.2B",
    rugRisk: "Low",
    holders: "142K",
    rr: 3.2},
  {
    ticker: "$AERO",
    name: "Aerodrome Finance",
    chain: "base",
    score: 62,
    band: "amber",
    liquidity: "$8.7M",
    mc: "$340M",
    rugRisk: "Medium",
    holders: "28K",
    rr: 1.8},
  {
    ticker: "$NORMIE",
    name: "Normie",
    chain: "base",
    score: 34,
    band: "brown",
    liquidity: "$1.2M",
    mc: "$12M",
    rugRisk: "High",
    holders: "4.2K",
    rr: 0.9}];

function ProjectCard({
  project,
  index}: {
  project: ProjectData;
  index: number;
}) {
  const bandColorVar = `var(--cabal-${project.band})`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.5,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1]}}
      className="group relative overflow-hidden border border-[color:var(--design-rule)] bg-[color:var(--design-surface)] p-5 transition-colors hover:border-[color:var(--cabal-accent)]/20"
      style={{ borderRadius: "var(--radius)" }}
    >
      <BorderBeam
        size={80}
        duration={8}
        colorFrom="var(--cabal-accent)"
        colorTo="var(--cabal-accent)"
        className="opacity-0 transition-opacity group-hover:opacity-100"
      />

      {/* Header row */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-bold text-[color:var(--design-ink)]">
              {project.ticker}
            </span>
            <span
              className="font-mono text-[9px] uppercase tracking-[0.2em] px-1.5 py-0.5"
              style={{
                borderRadius: "2px",
                backgroundColor:
                  project.chain === "solana"
                    ? "rgba(153, 69, 255, 0.15)"
                    : "rgba(0, 82, 255, 0.15)",
                color:
                  project.chain === "solana"
                    ? "#b57aff"
                    : "#5b9aff"}}
            >
              {project.chain}
            </span>
          </div>
          <span className="font-body text-xs text-[color:var(--design-muted)]">
            {project.name}
          </span>
        </div>
        <RiskRing
          score={project.score}
          band={project.band}
          size={52}
          strokeWidth={4}
        />
      </div>

      {/* Score bar */}
      <div className="mt-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--design-muted)]">
            Risk score
          </span>
          <span
            className="font-mono text-sm font-semibold tabular-nums"
            style={{ color: bandColorVar }}
          >
            {project.score}
          </span>
        </div>
        <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-[color:var(--design-rule)]">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${project.score}%`,
              backgroundColor: bandColorVar}}
          />
        </div>
      </div>

      {/* Metrics grid */}
      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
        {[
          { label: "Liquidity", value: project.liquidity },
          { label: "MCap", value: project.mc },
          { label: "Rug risk", value: project.rugRisk },
          { label: "Holders", value: project.holders }].map((m) => (
          <div key={m.label} className="flex items-baseline justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[color:var(--design-muted)]">
              {m.label}
            </span>
            <span className="font-mono text-xs tabular-nums text-[color:var(--design-ink)]">
              {m.value}
            </span>
          </div>
        ))}
      </div>

      {/* R:R footer */}
      <div className="mt-4 flex items-center justify-between border-t border-[color:var(--design-rule)] pt-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--design-muted)]">
          R:R
        </span>
        <span className="font-mono text-sm font-bold tabular-nums text-[color:var(--cabal-accent)]">
          <NumberTicker value={project.rr} decimalPlaces={1} delay={0.3 + index * 0.15} className="text-current"/>:1
        </span>
      </div>
    </motion.div>
  );
}

export default function ProjectCards() {
  return (
    <section
      id="project-cards"
      className="border-b border-[color:var(--design-rule)] bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <BlurFade inView inViewMargin="-10%">
          <div className="mb-3 flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[color:var(--cabal-accent)]">
              &gt; scan output
            </span>
            <span className="inline-block h-px w-12 bg-[color:var(--design-rule)]" />
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[color:var(--design-ink)] lg:text-4xl">
            Every project, ranked.
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[color:var(--design-muted)]">
            Color-coded risk bands, instant R:R ratios, and the metrics that
            matter — no filler.
          </p>
        </BlurFade>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MOCK_PROJECTS.map((project, i) => (
            <ProjectCard key={project.ticker} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
