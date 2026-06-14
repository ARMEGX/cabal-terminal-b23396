"use client";

import { useState, useEffect, useCallback } from "react";
import type { Project } from "@/lib/db/helpers";
import { RiskRing, getRiskColor, RISK_COLORS } from "@/components/risk-ring";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { AnimatedCircularProgressBar } from "@/components/registry/magicui/animated-circular-progress-bar";
import { cn } from "@/lib/utils";
import { fetchProject, fetchAgentCommentary, type AgentCommentary } from "@/lib/client/api";
import {
  X,
  Droplets,
  Users,
  Shield,
  ShieldCheck,
  ShieldAlert,
  TrendingUp,
  TrendingDown,
  Zap,
  Clock,
  Target,
  AlertTriangle,
  CheckCircle2,
  Brain,
  ExternalLink,
  Hash,
  Flame,
  Lock,
  Unlock,
  Ban} from "lucide-react";

const RISK_BAND_LABELS: Record<string, string> = {
  green: "GREEN",
  yellow: "YELLOW",
  brown: "BROWN",
  red: "RED"};

const RR_LABELS: Record<string, string> = {
  attractive: "Attractive",
  neutral: "Neutral",
  unfavorable: "Unfavorable",
  avoid: "Avoid"};

const DIFFICULTY_LABELS: Record<string, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  expert: "Expert"};

function formatUsd(value: number | null | undefined): string {
  if (value == null) return "—";
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return `$${value.toFixed(0)}`;
}

function formatPct(value: number | null | undefined): string {
  if (value == null) return "—";
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(0)}%`;
}

function formatRatio(value: number | null | undefined): string {
  if (value == null) return "—";
  return `${(value * 100).toFixed(1)}%`;
}

function formatNumber(value: number | null | undefined): string {
  if (value == null) return "—";
  return value.toLocaleString("en-US");
}

export function ProjectDetailDrawer({
  projectId,
  agentEnabled,
  mode,
  onClose}: {
  projectId: string | null;
  agentEnabled: boolean;
  mode: string;
  onClose: () => void;
}) {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [commentary, setCommentary] = useState<AgentCommentary | null>(null);
  const [commentaryLoading, setCommentaryLoading] = useState(false);

  const loadProject = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchProject(id);
      setProject(res.item);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load project");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (projectId) {
      loadProject(projectId);
      setCommentary(null);
    } else {
      setProject(null);
      setCommentary(null);
    }
  }, [projectId, loadProject]);

  useEffect(() => {
    if (project && agentEnabled && !commentary && !commentaryLoading) {
      setCommentaryLoading(true);
      fetchAgentCommentary(project.id, mode)
        .then((res) => setCommentary(res.commentary))
        .catch(() => {})
        .finally(() => setCommentaryLoading(false));
    }
  }, [project, agentEnabled, commentary, commentaryLoading, mode]);

  if (!projectId) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-full flex-col border-l border-border bg-background",
          "sm:w-[520px] lg:w-[580px]",
        )}
      >
        {/* Drawer header */}
        <div className="flex h-14 items-center justify-between border-b border-border px-4">
          <span className="font-display text-sm font-bold text-foreground">
            Project Intel
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="Close drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-4 pb-8">
            {loading && <DrawerSkeleton />}
            {error && (
              <div className="flex flex-col items-center gap-3 py-12">
                <AlertTriangle className="h-8 w-8 text-red-500" />
                <p className="text-sm text-muted-foreground">{error}</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => projectId && loadProject(projectId)}
                >
                  Retry
                </Button>
              </div>
            )}
            {project && !loading && (
              <DrawerContent
                project={project}
                agentEnabled={agentEnabled}
                commentary={commentary}
                commentaryLoading={commentaryLoading}
              />
            )}
          </div>
        </ScrollArea>
      </div>
    </>
  );
}

function DrawerContent({
  project,
  agentEnabled,
  commentary,
  commentaryLoading}: {
  project: Project;
  agentEnabled: boolean;
  commentary: AgentCommentary | null;
  commentaryLoading: boolean;
}) {
  const riskColor = getRiskColor(project.riskColor);
  const rrColor =
    project.rrLabel === "attractive"
      ? "#22C55E"
      : project.rrLabel === "neutral"
        ? "#F59E0B"
        : project.rrLabel === "unfavorable"
          ? "#92400E"
          : "#EF4444";

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start gap-4">
        <RiskRing
          score={project.projectScore ?? 0}
          riskColor={project.riskColor ?? "yellow"}
          size={72}
          strokeWidth={4}
        />
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-lg font-bold text-foreground">
            {project.name ?? "Unknown"}
          </h2>
          <div className="mt-1 flex items-center gap-2">
            <span className="font-mono text-sm font-bold text-[color:var(--design-accent)]">
              ${project.ticker ?? "?"}
            </span>
            <Badge
              variant="outline"
              className="border-border px-1.5 py-0 font-mono text-[10px] uppercase"
            >
              {project.chain}
            </Badge>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: riskColor }}
            />
            <span
              className="font-mono text-xs font-semibold uppercase tracking-wider"
              style={{ color: riskColor }}
            >
              {RISK_BAND_LABELS[project.riskColor ?? ""] ?? project.riskColor}
            </span>
            <span className="text-xs text-muted-foreground">
              · Rug risk: {project.rugRiskScore ?? "—"}
            </span>
          </div>
        </div>
      </div>

      {/* Thesis summary */}
      {project.thesisSummary && (
        <div className="rounded border border-border bg-card p-3">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {project.thesisSummary}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <Badge
              variant="outline"
              className="border-border px-1.5 py-0 text-[10px]"
            >
              {(project.narrative ?? "").replace(/_/g, " ")}
            </Badge>
            {project.badgeHint && (
              <Badge
                variant="outline"
                className="border-[color:var(--design-accent)]/30 px-1.5 py-0 text-[10px] text-[color:var(--design-accent)]"
              >
                {project.badgeHint}
              </Badge>
            )}
          </div>
        </div>
      )}

      {/* Social / KOL panel */}
      <Section title="Social & KOL Activity" icon={<Hash className="h-3.5 w-3.5" />}>
        <div className="grid grid-cols-3 gap-3">
          <MetricBox
            label="Social Score"
            value={project.socialScore ?? 0}
            max={100}
            color="#10B981"
          />
          <MetricBox
            label="KOL Mentions"
            value={project.kolMentions ?? 0}
          />
          <MetricBox
            label="Retail Mentions"
            value={project.retailMentions ?? 0}
          />
        </div>
        <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
          <span>Trend:</span>
          <Badge
            variant="outline"
            className={cn(
              "px-1.5 py-0 text-[10px]",
              project.engagementTrend === "accelerating" &&
                "border-emerald-500/30 text-emerald-500",
              project.engagementTrend === "declining" &&
                "border-red-500/30 text-red-500",
            )}
          >
            {(project.engagementTrend ?? "stable").charAt(0).toUpperCase() +
              (project.engagementTrend ?? "stable").slice(1)}
          </Badge>
        </div>
      </Section>

      {/* Security & Rug Risk */}
      <Section title="Security & Rug Risk" icon={<Shield className="h-3.5 w-3.5" />}>
        <div className="space-y-3">
          {/* Liquidity */}
          <SubCard title="Liquidity" icon={<Droplets className="h-3 w-3" />}>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-muted-foreground">Liquidity:</span>{" "}
                <span className="text-foreground font-medium">
                  {formatUsd(project.liquidityUsd)}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">LiQ/MCap:</span>{" "}
                <span className="text-foreground font-medium">
                  {formatRatio(project.liquidityToMcapRatio)}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">LP Status:</span>{" "}
                <span className="text-foreground font-medium flex items-center gap-1 inline-flex">
                  {project.lpStatus === "locked" ? (
                    <Lock className="h-3 w-3 text-emerald-500" />
                  ) : project.lpStatus === "unlocked" ? (
                    <Unlock className="h-3 w-3 text-amber-500" />
                  ) : (
                    <Ban className="h-3 w-3 text-red-500" />
                  )}
                  {(project.lpStatus ?? "unknown").charAt(0).toUpperCase() +
                    (project.lpStatus ?? "unknown").slice(1)}
                </span>
              </div>
              {project.lpLockDurationDays != null && project.lpLockDurationDays > 0 && (
                <div>
                  <span className="text-muted-foreground">Lock:</span>{" "}
                  <span className="text-foreground font-medium">
                    {project.lpLockDurationDays}d
                  </span>
                </div>
              )}
            </div>
          </SubCard>

          {/* Holders */}
          <SubCard title="Holders" icon={<Users className="h-3 w-3" />}>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-muted-foreground">Total:</span>{" "}
                <span className="text-foreground font-medium">
                  {formatNumber(project.holderCount)}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Top 1:</span>{" "}
                <span className="text-foreground font-medium">
                  {(project.top1Pct ?? 0).toFixed(1)}%
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Top 3:</span>{" "}
                <span className="text-foreground font-medium">
                  {(project.top3Pct ?? 0).toFixed(1)}%
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Top 10:</span>{" "}
                <span className="text-foreground font-medium">
                  {(project.top10Pct ?? 0).toFixed(1)}%
                </span>
              </div>
            </div>
          </SubCard>

          {/* Contract */}
          <SubCard title="Contract" icon={<ShieldCheck className="h-3 w-3" />}>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-1.5">
                {project.mintAuthorityActive ? (
                  <ShieldAlert className="h-3 w-3 text-red-500" />
                ) : (
                  <ShieldCheck className="h-3 w-3 text-emerald-500" />
                )}
                <span className="text-muted-foreground">Mint Auth:</span>{" "}
                <span className={project.mintAuthorityActive ? "text-red-500" : "text-emerald-500"}>
                  {project.mintAuthorityActive ? "Active" : "Revoked"}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {project.freezeOrBlacklistFunctions ? (
                  <AlertTriangle className="h-3 w-3 text-amber-500" />
                ) : (
                  <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                )}
                <span className="text-muted-foreground">Freeze:</span>{" "}
                <span className={project.freezeOrBlacklistFunctions ? "text-amber-500" : "text-emerald-500"}>
                  {project.freezeOrBlacklistFunctions ? "Present" : "Absent"}
                </span>
              </div>
            </div>
          </SubCard>

          {/* Creator */}
          <SubCard title="Creator & LP" icon={<Flame className="h-3 w-3" />}>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-muted-foreground">Wallet Risk:</span>{" "}
                <span className="text-foreground font-medium">
                  {project.creatorWalletRiskScore ?? "—"}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Past Rugs:</span>{" "}
                <span
                  className={cn(
                    "font-medium",
                    (project.creatorPastRugsCount ?? 0) > 0
                      ? "text-red-500"
                      : "text-emerald-500",
                  )}
                >
                  {project.creatorPastRugsCount ?? 0}
                </span>
              </div>
            </div>
          </SubCard>
        </div>
      </Section>

      {/* R:R & Execution */}
      <Section title="Risk-Reward & Execution" icon={<Target className="h-3.5 w-3.5" />}>
        <div className="space-y-3">
          <div className="flex items-center gap-4">
            <div className="flex-1 space-y-2">
              <RRBar label="Base case" value={project.baseCaseUpsidePct} color="#22C55E" />
              <RRBar label="Moon case" value={project.moonCaseUpsidePct} color="#F59E0B" />
              <RRBar label="Downside" value={project.downsideRiskPct ? -project.downsideRiskPct : 0} color="#EF4444" />
            </div>
            <div className="text-center">
              <div
                className="font-mono text-lg font-bold"
                style={{ color: rrColor }}
              >
                {RR_LABELS[project.rrLabel ?? "neutral"] ?? project.rrLabel}
              </div>
              <span className="text-[10px] text-muted-foreground">R:R Label</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 rounded border border-border bg-card p-2.5 text-xs">
            <div>
              <span className="block text-muted-foreground">Position</span>
              <span className="font-mono font-medium text-foreground">
                {project.suggestedPositionSizePct ?? "—"}% stack
              </span>
            </div>
            <div>
              <span className="block text-muted-foreground">Style</span>
              <span className="font-medium text-foreground">
                {(project.suggestedTradeStyle ?? "").replace(/_/g, " ")}
              </span>
            </div>
            <div>
              <span className="block text-muted-foreground">Horizon</span>
              <span className="font-mono font-medium text-foreground">
                {project.timeHorizonDays ?? "—"}d
              </span>
            </div>
          </div>
        </div>
      </Section>

      {/* AI Agent Commentary */}
      {agentEnabled && (
        <Section title="AI Agent Insights" icon={<Brain className="h-3.5 w-3.5" />}>
          {commentaryLoading && (
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/6" />
            </div>
          )}
          {commentary && (
            <div className="space-y-2.5 text-sm">
              <CommentaryItem
                label="Why this setup"
                text={commentary.whyThisSetup}
                color="#10B981"
              />
              <CommentaryItem
                label="Main risks"
                text={commentary.mainRisks}
                color="#F59E0B"
              />
              <CommentaryItem
                label="How to play"
                text={commentary.howToPlay}
                color="#3B82F6"
              />
            </div>
          )}
          {!commentaryLoading && !commentary && (
            <p className="text-xs text-muted-foreground">
              No commentary available yet.
            </p>
          )}
        </Section>
      )}

      {/* Gamification */}
      {project.difficulty && (
        <div className="flex items-center gap-3 rounded border border-border bg-card p-3 text-xs">
          <div>
            <span className="text-muted-foreground">Difficulty:</span>{" "}
            <span className="font-medium text-foreground">
              {DIFFICULTY_LABELS[project.difficulty] ?? project.difficulty}
            </span>
          </div>
          {project.badgeHint && (
            <>
              <span className="text-border">|</span>
              <span className="text-muted-foreground">{project.badgeHint}</span>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function DrawerSkeleton() {
  return (
    <div className="space-y-5">
      <div className="flex items-start gap-4">
        <Skeleton className="h-[72px] w-[72px] rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
      <Skeleton className="h-20 w-full" />
      <div className="grid grid-cols-3 gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-16" />
        ))}
      </div>
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-32 w-full" />
    </div>
  );
}

// ── Helper components ───────────────────────────────────────────────────────

function Section({
  title,
  icon,
  children}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2.5">
      <h3 className="flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {icon}
        {title}
      </h3>
      {children}
    </div>
  );
}

function SubCard({
  title,
  icon,
  children}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded border border-border bg-card p-2.5">
      <h4 className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-foreground">
        {icon}
        {title}
      </h4>
      {children}
    </div>
  );
}

function MetricBox({
  label,
  value,
  max,
  color}: {
  label: string;
  value: number;
  max?: number;
  color?: string;
}) {
  if (max != null) {
    return (
      <div className="flex flex-col items-center gap-1 rounded border border-border bg-card p-2">
        <AnimatedCircularProgressBar
          value={value}
          max={max}
          gaugePrimaryColor={color ?? "#10B981"}
          gaugeSecondaryColor="rgba(255,255,255,0.06)"
          className="size-12 text-xs"
        />
        <span className="text-[10px] text-muted-foreground">{label}</span>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center gap-0.5 rounded border border-border bg-card p-2">
      <span className="font-mono text-base font-bold text-foreground tabular-nums">
        {value}
      </span>
      <span className="text-[10px] text-muted-foreground">{label}</span>
    </div>
  );
}

function RRBar({
  label,
  value,
  color}: {
  label: string;
  value: number | null | undefined;
  color: string;
}) {
  const safeValue = value ?? 0;
  const absMax = 600;
  const width = Math.min(100, (Math.abs(safeValue) / absMax) * 100);

  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-16 shrink-0 text-muted-foreground">{label}</span>
      <div className="relative h-2 flex-1 overflow-hidden rounded bg-muted/40">
        <div
          className="h-full rounded transition-all duration-500"
          style={{ width: `${width}%`, backgroundColor: color }}
        />
      </div>
      <span className="w-14 text-right font-mono tabular-nums" style={{ color }}>
        {formatPct(safeValue)}
      </span>
    </div>
  );
}

function CommentaryItem({
  label,
  text,
  color}: {
  label: string;
  text: string;
  color: string;
}) {
  return (
    <div className="rounded border border-border bg-card p-2.5">
      <span
        className="mb-1 block text-[10px] font-semibold uppercase tracking-wider"
        style={{ color }}
      >
        {label}
      </span>
      <p className="text-xs leading-relaxed text-muted-foreground">{text}</p>
    </div>
  );
}
