"use client";

import { useState, useEffect } from "react";
import { fetchDashboardStats, type DashboardStats } from "@/lib/client/api";
import type { Project } from "@/lib/db/helpers";
import { NumberTicker } from "@/components/registry/magicui/number-ticker";
import { BorderBeam } from "@/components/registry/magicui/border-beam";
import { GridPattern } from "@/components/registry/magicui/grid-pattern";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { RiskRing, getRiskColor } from "@/components/risk-ring";
import { cn } from "@/lib/utils";
import Link from "next/link";
import {
  Activity,
  Shield,
  TrendingUp,
  Bell,
  Zap,
  ArrowRight,
  RefreshCw,
  BarChart3} from "lucide-react";

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchDashboardStats();
      setStats(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load stats");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="relative min-h-screen">
      <GridPattern
        width={32}
        height={32}
        className="opacity-[0.04] fill-foreground stroke-foreground"
      />

      <div className="relative mx-auto max-w-[var(--design-container)] px-4 py-4 md:px-6">
        <div className="mb-6">
          <h1 className="font-display text-xl font-bold text-foreground md:text-2xl">
            Intelligence Overview
          </h1>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Aggregate scan metrics across your tracked universe.
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            <div className="flex items-center justify-between">
              <span>{error}</span>
              <Button variant="outline" size="sm" onClick={load}>
                <RefreshCw className="mr-1 h-3 w-3" />
                Retry
              </Button>
            </div>
          </div>
        )}

        {loading ? (
          <DashboardSkeleton />
        ) : stats ? (
          <DashboardContent stats={stats} />
        ) : null}
      </div>
    </div>
  );
}

function DashboardContent({ stats }: { stats: DashboardStats }) {
  const riskDist = stats.riskDistribution ?? { green: 0, yellow: 0, brown: 0, red: 0 };
  const totalRisk = riskDist.green + riskDist.yellow + riskDist.brown + riskDist.red;

  return (
    <div className="space-y-6">
      {/* Primary stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <BigStat
          label="Projects Tracked"
          value={stats.totalProjects ?? 0}
          icon={<BarChart3 className="h-4 w-4 text-[color:var(--design-accent)]" />}
        />
        <BigStat
          label="Avg R:R Ratio"
          value={stats.avgRrRatio ?? 0}
          decimalPlaces={1}
          suffix="x"
          icon={<TrendingUp className="h-4 w-4 text-emerald-500" />}
        />
        <BigStat
          label="Active Alerts"
          value={stats.alertCount ?? 0}
          icon={<Bell className="h-4 w-4 text-amber-500" />}
        />
        <BigStat
          label="Scan Health"
          value={totalRisk > 0 ? Math.round((riskDist.green / totalRisk) * 100) : 0}
          suffix="%"
          icon={<Shield className="h-4 w-4 text-emerald-500" />}
        />
      </div>

      {/* Risk distribution */}
      <div className="relative rounded border border-border bg-card p-4">
        <h2 className="mb-3 font-display text-sm font-bold text-foreground">
          Risk Distribution
        </h2>
        <div className="flex items-end gap-6">
          {(["green", "yellow", "brown", "red"] as const).map((band) => {
            const count = riskDist[band] ?? 0;
            const pct = totalRisk > 0 ? (count / totalRisk) * 100 : 0;
            const color = getRiskColor(band);
            return (
              <div key={band} className="flex flex-1 flex-col items-center gap-2">
                <span className="font-mono text-lg font-bold tabular-nums" style={{ color }}>
                  <NumberTicker value={count} className="text-current"/>
                </span>
                <div className="relative h-24 w-full overflow-hidden rounded bg-muted/20">
                  <div
                    className="absolute bottom-0 w-full rounded transition-all duration-700"
                    style={{
                      height: `${Math.max(2, pct)}%`,
                      backgroundColor: color}}
                  />
                </div>
                <span
                  className="text-[11px] font-mono font-semibold uppercase tracking-wider"
                  style={{ color }}
                >
                  {band}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top movers */}
      {stats.topMovers && stats.topMovers.length > 0 && (
        <div className="relative rounded border border-border bg-card p-4">
          <BorderBeam size={60} duration={10} colorFrom="#FF6B2B" colorTo="#10B981" />
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-sm font-bold text-foreground">
              Top Movers (24h)
            </h2>
            <Link href="/app">
              <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground">
                View all
                <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {stats.topMovers.slice(0, 5).map((project) => (
              <TopMoverCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function BigStat({
  label,
  value,
  decimalPlaces = 0,
  suffix,
  icon}: {
  label: string;
  value: number;
  decimalPlaces?: number;
  suffix?: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded border border-border bg-card p-4">
      <div className="flex items-center gap-2 text-muted-foreground">
        {icon}
        <span className="text-[10px] font-semibold uppercase tracking-wider">
          {label}
        </span>
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="font-mono text-2xl font-bold tabular-nums text-foreground">
          <NumberTicker value={value} decimalPlaces={decimalPlaces} className="text-current"/>
        </span>
        {suffix && (
          <span className="text-sm text-muted-foreground">{suffix}</span>
        )}
      </div>
    </div>
  );
}

function TopMoverCard({ project }: { project: Project }) {
  const riskColor = getRiskColor(project.riskColor);

  return (
    <div className="flex items-center gap-3 rounded border border-border bg-background/50 p-3">
      <RiskRing
        score={project.projectScore ?? 0}
        riskColor={project.riskColor ?? "yellow"}
        size={40}
        strokeWidth={2.5}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate font-display text-sm font-bold text-foreground">
            {project.name ?? "Unknown"}
          </span>
          <span className="shrink-0 font-mono text-xs text-[color:var(--design-accent)]">
            ${project.ticker ?? "?"}
          </span>
        </div>
        <div className="mt-0.5 flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: riskColor }}
            />
            {(project.riskColor ?? "").toUpperCase()}
          </span>
          <span>·</span>
          <span>{project.chain?.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-24 rounded" />
        ))}
      </div>
      <Skeleton className="h-48 rounded" />
      <Skeleton className="h-40 rounded" />
    </div>
  );
}
