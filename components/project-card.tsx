"use client";

import type { Project } from "@/lib/db/helpers";
import { RiskRing, getRiskColor } from "@/components/risk-ring";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Droplets,
  BarChart3,
  Shield,
  Users,
  TrendingUp,
  TrendingDown,
  Zap,
  Clock} from "lucide-react";
import { BorderBeam } from "@/components/registry/magicui/border-beam";

const CHAIN_LABELS: Record<string, string> = {
  solana: "SOL",
  base: "BASE"};

const RISK_BAND_LABELS: Record<string, string> = {
  green: "GREEN",
  yellow: "YELLOW",
  brown: "BROWN",
  red: "RED"};

const TRADE_STYLE_LABELS: Record<string, string> = {
  scalp: "Scalp",
  short_term_swing: "Swing",
  long_term_hold: "Hold"};

function formatUsd(value: number | null | undefined): string {
  if (value == null) return "—";
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`;
  return `$${value.toFixed(0)}`;
}

function formatPct(value: number | null | undefined): string {
  if (value == null) return "—";
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(0)}%`;
}

function formatNumber(value: number | null | undefined): string {
  if (value == null) return "—";
  return value.toLocaleString("en-US");
}

export function ProjectCard({
  project,
  onClick,
  isTop,
  agentEnabled}: {
  project: Project;
  onClick: () => void;
  isTop?: boolean;
  agentEnabled?: boolean;
}) {
  const riskColor = getRiskColor(project.riskColor);

  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={`project-card-${project.id}`}
      className={cn(
        "group relative w-full rounded border border-border bg-card p-4 text-left transition-all duration-200",
        "hover:border-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isTop && "border-[color:var(--design-accent)]/30",
      )}
    >
      {isTop && (
        <BorderBeam
          size={80}
          duration={8}
          colorFrom="#FF6B2B"
          colorTo="#10B981"
          borderWidth={1}
        />
      )}

      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-display text-sm font-bold text-foreground truncate">
              {project.name ?? "Unknown"}
            </h3>
            <span className="shrink-0 font-mono text-xs font-bold text-[color:var(--design-accent)]">
              ${project.ticker ?? "?"}
            </span>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            <Badge
              variant="outline"
              className="border-border px-1.5 py-0 font-mono text-[10px] uppercase"
            >
              {CHAIN_LABELS[project.chain ?? ""] ?? project.chain}
            </Badge>
            <Badge
              variant="outline"
              className="border-border px-1.5 py-0 text-[10px]"
            >
              {(project.narrative ?? "").replace(/_/g, " ")}
            </Badge>
            <Badge
              variant="outline"
              className="border-border px-1.5 py-0 text-[10px]"
            >
              {TRADE_STYLE_LABELS[project.suggestedTradeStyle ?? ""] ?? project.suggestedTradeStyle}
            </Badge>
          </div>
        </div>
        <RiskRing
          score={project.projectScore ?? 0}
          riskColor={project.riskColor ?? "yellow"}
          size={56}
          strokeWidth={3}
        />
      </div>

      {/* Risk band */}
      <div className="mt-3 flex items-center gap-2">
        <span
          className="inline-block h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: riskColor }}
        />
        <span
          className="font-mono text-[11px] font-semibold uppercase tracking-wider"
          style={{ color: riskColor }}
        >
          {RISK_BAND_LABELS[project.riskColor ?? ""] ?? project.riskColor}
        </span>
        <span className="font-mono text-[11px] text-muted-foreground">
          Rug: {project.rugRiskScore ?? "—"}
        </span>
      </div>

      {/* Quick metrics */}
      <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Droplets className="h-3 w-3 shrink-0" />
          <span className="truncate">Liq: {formatUsd(project.liquidityUsd)}</span>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <BarChart3 className="h-3 w-3 shrink-0" />
          <span className="truncate">Score: {project.projectScore ?? "—"}/100</span>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Users className="h-3 w-3 shrink-0" />
          <span className="truncate">Holders: {formatNumber(project.holderCount)}</span>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Shield className="h-3 w-3 shrink-0" />
          <span className="truncate">LP: {project.lpStatus ?? "—"}</span>
        </div>
      </div>

      {/* R:R Snapshot */}
      <div className="mt-3 flex items-center gap-3 border-t border-border pt-3">
        <div className="flex items-center gap-1">
          <TrendingUp className="h-3 w-3 text-emerald-500" />
          <span className="font-mono text-xs tabular-nums text-emerald-500">
            {formatPct(project.baseCaseUpsidePct)}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Zap className="h-3 w-3 text-amber-500" />
          <span className="font-mono text-xs tabular-nums text-amber-500">
            {formatPct(project.moonCaseUpsidePct)}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <TrendingDown className="h-3 w-3 text-red-500" />
          <span className="font-mono text-xs tabular-nums text-red-500">
            {formatPct(project.downsideRiskPct ? -project.downsideRiskPct : null)}
          </span>
        </div>
      </div>

      {/* Execution hint */}
      <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {project.timeHorizonDays ?? "—"}d horizon
        </span>
        <span>
          Size: {project.suggestedPositionSizePct ?? "—"}% stack
        </span>
      </div>
    </button>
  );
}

export function ProjectCardSkeleton() {
  return (
    <div className="rounded border border-border bg-card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 space-y-2">
          <div className="h-4 w-32 animate-pulse rounded bg-muted/60" />
          <div className="flex gap-2">
            <div className="h-4 w-10 animate-pulse rounded bg-muted/60" />
            <div className="h-4 w-16 animate-pulse rounded bg-muted/60" />
          </div>
        </div>
        <div className="h-14 w-14 animate-pulse rounded-full bg-muted/60" />
      </div>
      <div className="mt-3 h-4 w-20 animate-pulse rounded bg-muted/60" />
      <div className="mt-3 grid grid-cols-2 gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-4 animate-pulse rounded bg-muted/60" />
        ))}
      </div>
      <div className="mt-3 flex gap-3 border-t border-border pt-3">
        <div className="h-4 w-16 animate-pulse rounded bg-muted/60" />
        <div className="h-4 w-16 animate-pulse rounded bg-muted/60" />
        <div className="h-4 w-16 animate-pulse rounded bg-muted/60" />
      </div>
    </div>
  );
}
