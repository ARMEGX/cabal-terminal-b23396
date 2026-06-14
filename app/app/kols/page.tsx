"use client";

import { useState, useEffect, useCallback } from "react";
import { fetchProjects, fetchUserSettings, type ProjectFilters } from "@/lib/client/api";
import type { Project } from "@/lib/db/helpers";
import { ProjectCard, ProjectCardSkeleton } from "@/components/project-card";
import { ProjectDetailDrawer } from "@/components/project-detail-drawer";
import { GridPattern } from "@/components/registry/magicui/grid-pattern";
import { NumberTicker } from "@/components/registry/magicui/number-ticker";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Users,
  TrendingUp,
  RefreshCw,
  Hash,
  Zap} from "lucide-react";

export default function KolsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [kolWatchlist, setKolWatchlist] = useState<string[]>([]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Load KOL watchlist from settings
      try {
        const settings = await fetchUserSettings();
        setKolWatchlist(settings.kolWatchlist ?? []);
      } catch {
        // Settings might not exist yet
      }

      // Load projects filtered to KOL watchlist mode
      const res = await fetchProjects({ mode: "kolWatchlist", limit: 50 });
      setProjects(res.items ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load KOL data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Calculate KOL stats
  const highKolProjects = projects.filter(
    (p) => (p.kolMentions ?? 0) >= 3,
  );
  const avgKolMentions =
    projects.length > 0
      ? Math.round(
          projects.reduce((sum, p) => sum + (p.kolMentions ?? 0), 0) /
            projects.length,
        )
      : 0;
  const acceleratingProjects = projects.filter(
    (p) => p.engagementTrend === "accelerating",
  );

  return (
    <div className="relative min-h-screen">
      <GridPattern
        width={32}
        height={32}
        className="opacity-[0.04] fill-foreground stroke-foreground"
      />

      <div className="relative mx-auto max-w-[var(--design-container)] px-4 py-4 md:px-6">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-foreground md:text-2xl">
              KOL Intelligence
            </h1>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Track key opinion leader activity across your scan universe.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={load}
            disabled={loading}
            className="h-8"
          >
            <RefreshCw className={cn("mr-1 h-3 w-3", loading && "animate-spin")} />
            Refresh
          </Button>
        </div>

        {/* Stats */}
        <div className="mb-4 grid grid-cols-3 gap-2">
          <div className="rounded border border-border bg-card p-3">
            <div className="flex items-center gap-1.5 text-[color:var(--design-accent)]">
              <Users className="h-3.5 w-3.5" />
              <span className="text-[10px] font-semibold uppercase tracking-wider">
                High KOL Activity
              </span>
            </div>
            <span className="mt-1 block font-mono text-xl font-bold tabular-nums text-foreground">
              <NumberTicker value={highKolProjects.length} className="text-current"/>
            </span>
          </div>
          <div className="rounded border border-border bg-card p-3">
            <div className="flex items-center gap-1.5 text-amber-500">
              <Hash className="h-3.5 w-3.5" />
              <span className="text-[10px] font-semibold uppercase tracking-wider">
                Avg Mentions
              </span>
            </div>
            <span className="mt-1 block font-mono text-xl font-bold tabular-nums text-foreground">
              <NumberTicker value={avgKolMentions} className="text-current"/>
            </span>
          </div>
          <div className="rounded border border-border bg-card p-3">
            <div className="flex items-center gap-1.5 text-emerald-500">
              <TrendingUp className="h-3.5 w-3.5" />
              <span className="text-[10px] font-semibold uppercase tracking-wider">
                Accelerating
              </span>
            </div>
            <span className="mt-1 block font-mono text-xl font-bold tabular-nums text-foreground">
              <NumberTicker value={acceleratingProjects.length} className="text-current"/>
            </span>
          </div>
        </div>

        {/* KOL watchlist tags */}
        {kolWatchlist.length > 0 && (
          <div className="mb-4 rounded border border-border bg-card p-3">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Watched KOLs
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {kolWatchlist.map((kol, i) => (
                <Badge
                  key={i}
                  variant="outline"
                  className="border-[color:var(--design-accent)]/30 px-2 py-0.5 font-mono text-[11px] text-[color:var(--design-accent)]"
                >
                  {kol}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-4 rounded border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            {error}
          </div>
        )}

        {/* Projects grid */}
        {loading ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <ProjectCardSkeleton key={i} />
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="flex flex-col items-center py-20">
            <Users className="h-12 w-12 text-muted-foreground/30" />
            <h3 className="mt-4 font-display text-base font-bold text-foreground">
              No KOL-tracked projects
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Switch to KOL Watch mode in the Terminal to see projects with KOL
              momentum.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => setSelectedId(project.id)}
                isTop={
                  (project.kolMentions ?? 0) >= 3 &&
                  project.engagementTrend === "accelerating"
                }
              />
            ))}
          </div>
        )}
      </div>

      <ProjectDetailDrawer
        projectId={selectedId}
        agentEnabled={false}
        mode="kolWatchlist"
        onClose={() => setSelectedId(null)}
      />
    </div>
  );
}
