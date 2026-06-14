"use client";

import { useState, useEffect, useCallback } from "react";
import type { Project } from "@/lib/db/helpers";
import {
  fetchProjects,
  fetchAlerts,
  type ProjectFilters,
  type AlertListResponse} from "@/lib/client/api";
import { ProjectCard, ProjectCardSkeleton } from "@/components/project-card";
import { ProjectDetailDrawer } from "@/components/project-detail-drawer";
import {
  FilterControls,
  type FilterState} from "@/components/filter-controls";
import { CreateProjectDialog } from "@/components/create-project-dialog";
import { RiskRing, getRiskColor } from "@/components/risk-ring";
import { NumberTicker } from "@/components/registry/magicui/number-ticker";
import { GridPattern } from "@/components/registry/magicui/grid-pattern";
import { AnimatedList } from "@/components/registry/magicui/animated-list";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import {
  Radar,
  AlertTriangle,
  Bell,
  TrendingUp,
  Shield,
  Activity,
  LayoutGrid,
  List,
  ChevronRight,
  RefreshCw} from "lucide-react";

const DEFAULT_FILTERS: FilterState = {
  mode: "mixed_scan",
  chains: ["solana", "base"],
  riskFilter: "all",
  minLiquidity: 0,
  timeWindow: 24};

export default function TerminalPage() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [projects, setProjects] = useState<Project[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [agentEnabled, setAgentEnabled] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [alerts, setAlerts] = useState<AlertListResponse | null>(null);

  const loadProjects = useCallback(
    async (isScan = false) => {
      if (isScan) setScanning(true);
      else setLoading(true);
      setError(null);
      try {
        const params: ProjectFilters = {
          mode: filters.mode,
          chain: filters.chains.join(",") || undefined,
          risk_filter: filters.riskFilter !== "all" ? filters.riskFilter : undefined,
          min_liquidity: filters.minLiquidity > 0 ? filters.minLiquidity : undefined,
          time_window_hours: filters.timeWindow,
          limit: 50};
        const res = await fetchProjects(params);
        setProjects(res.items ?? []);
        setTotal(res.total ?? 0);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load projects");
      } finally {
        setLoading(false);
        setScanning(false);
      }
    },
    [filters],
  );

  useEffect(() => {
    loadProjects();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    fetchAlerts(10)
      .then((res) => setAlerts(res))
      .catch(() => {});
  }, []);

  // Stats summary
  const riskCounts = projects.reduce(
    (acc, p) => {
      const key = (p.riskColor ?? "yellow") as keyof typeof acc;
      acc[key] = (acc[key] ?? 0) + 1;
      return acc;
    },
    { green: 0, yellow: 0, brown: 0, red: 0 },
  );

  const avgScore =
    projects.length > 0
      ? Math.round(
          projects.reduce((sum, p) => sum + (p.projectScore ?? 0), 0) /
            projects.length,
        )
      : 0;

  const avgRR =
    projects.length > 0
      ? (
          projects.reduce(
            (sum, p) =>
              sum +
              (p.baseCaseUpsidePct ?? 0) /
                Math.max(1, p.downsideRiskPct ?? 1),
            0,
          ) / projects.length
        ).toFixed(1)
      : "0.0";

  return (
    <div className="relative min-h-screen">
      {/* Subtle grid background */}
      <GridPattern
        width={32}
        height={32}
        className="opacity-[0.04] fill-foreground stroke-foreground"
      />

      <div className="relative mx-auto max-w-[var(--design-container)] px-4 py-4 md:px-6">
        {/* Page header */}
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-foreground md:text-2xl">
              Terminal
            </h1>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Live scan · {total} projects tracked
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1 rounded border border-border bg-card px-2 py-1 md:flex">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={cn(
                  "rounded p-1 transition-colors",
                  viewMode === "grid"
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
                aria-label="Grid view"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={cn(
                  "rounded p-1 transition-colors",
                  viewMode === "list"
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
                aria-label="List view"
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
            <CreateProjectDialog onCreated={() => loadProjects()} />
          </div>
        </div>

        {/* Stats row */}
        <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <StatsTile
            label="Green"
            value={riskCounts.green}
            color="#22C55E"
            icon={<Shield className="h-3.5 w-3.5" />}
          />
          <StatsTile
            label="Yellow"
            value={riskCounts.yellow}
            color="#F59E0B"
            icon={<AlertTriangle className="h-3.5 w-3.5" />}
          />
          <StatsTile
            label="Avg Score"
            value={avgScore}
            color="#10B981"
            icon={<Activity className="h-3.5 w-3.5" />}
            suffix="/100"
          />
          <StatsTile
            label="Avg R:R"
            value={parseFloat(avgRR) || 0}
            color="#3B82F6"
            icon={<TrendingUp className="h-3.5 w-3.5" />}
            suffix="x"
            decimalPlaces={1}
          />
        </div>

        {/* Filters */}
        <div className="mb-4 rounded border border-border bg-card p-3">
          <FilterControls
            filters={filters}
            onChange={setFilters}
            onScan={() => loadProjects(true)}
            scanning={scanning}
            agentEnabled={agentEnabled}
            onAgentToggle={setAgentEnabled}
          />
        </div>

        {/* Error */}
        {error && (
          <div className="mb-4 rounded border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            <div className="flex items-center justify-between">
              <span>{error}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => loadProjects()}
                className="ml-2"
              >
                <RefreshCw className="mr-1 h-3 w-3" />
                Retry
              </Button>
            </div>
          </div>
        )}

        {/* Main content + alerts sidebar */}
        <div className="flex gap-4">
          {/* Projects grid/list */}
          <div className="min-w-0 flex-1" data-testid="projects-container">
            {loading ? (
              <div
                className={cn(
                  "grid gap-3",
                  viewMode === "grid"
                    ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                    : "grid-cols-1",
                )}
              >
                {Array.from({ length: 6 }).map((_, i) => (
                  <ProjectCardSkeleton key={i} />
                ))}
              </div>
            ) : projects.length === 0 ? (
              <EmptyState />
            ) : (
              <div
                className={cn(
                  "grid gap-3",
                  viewMode === "grid"
                    ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                    : "grid-cols-1",
                )}
              >
                {projects.map((project, i) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onClick={() => setSelectedId(project.id)}
                    isTop={i < 3}
                    agentEnabled={agentEnabled}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Alerts sidebar (desktop) */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-20 space-y-3">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-muted-foreground" />
                <span className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Recent Alerts
                </span>
              </div>
              <ScrollArea className="h-[400px]">
                {alerts && alerts.items.length > 0 ? (
                  <AnimatedList delay={300} className="gap-2">
                    {alerts.items.map((alert) => (
                      <AlertItem key={alert.id} alert={alert} />
                    ))}
                  </AnimatedList>
                ) : (
                  <p className="py-8 text-center text-xs text-muted-foreground">
                    No recent alerts.
                  </p>
                )}
              </ScrollArea>
            </div>
          </aside>
        </div>
      </div>

      {/* Detail drawer */}
      <ProjectDetailDrawer
        projectId={selectedId}
        agentEnabled={agentEnabled}
        mode={filters.mode}
        onClose={() => setSelectedId(null)}
      />
    </div>
  );
}

// ── Sub-components ──────────────────────────────────────────────────────────

function StatsTile({
  label,
  value,
  color,
  icon,
  suffix,
  decimalPlaces = 0}: {
  label: string;
  value: number;
  color: string;
  icon: React.ReactNode;
  suffix?: string;
  decimalPlaces?: number;
}) {
  return (
    <div className="rounded border border-border bg-card p-3">
      <div className="flex items-center gap-1.5 text-muted-foreground">
        <span style={{ color }}>{icon}</span>
        <span className="text-[10px] font-semibold uppercase tracking-wider">
          {label}
        </span>
      </div>
      <div className="mt-1 flex items-baseline gap-1">
        <span
          className="font-mono text-xl font-bold tabular-nums"
          style={{ color }}
        >
          <NumberTicker value={value} decimalPlaces={decimalPlaces} className="text-current"/>
        </span>
        {suffix && (
          <span className="text-xs text-muted-foreground">{suffix}</span>
        )}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative">
        <Radar className="h-12 w-12 text-muted-foreground/30" />
      </div>
      <h3 className="mt-4 font-display text-base font-bold text-foreground">
        No projects in scan
      </h3>
      <p className="mt-1 max-w-sm text-center text-sm text-muted-foreground">
        Adjust your filters and hit Run Scan, or add a token manually to start
        tracking.
      </p>
    </div>
  );
}

function AlertItem({
  alert}: {
  alert: { id: string; type: string; title: string; severity: string; description?: string | null; createdAt: Date | string };
}) {
  const severityColor =
    alert.severity === "critical"
      ? "#EF4444"
      : alert.severity === "warning"
        ? "#F59E0B"
        : "#6B7280";

  return (
    <div className="rounded border border-border bg-card p-2.5 text-xs">
      <div className="flex items-center gap-1.5">
        <span
          className="inline-block h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: severityColor }}
        />
        <span className="font-medium text-foreground truncate">
          {alert.title ?? "Alert"}
        </span>
      </div>
      {alert.description && (
        <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground line-clamp-2">
          {alert.description}
        </p>
      )}
    </div>
  );
}
