"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ShimmerButton } from "@/components/registry/magicui/shimmer-button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Search, SlidersHorizontal, Brain } from "lucide-react";

const MODES = [
  { value: "mixed_scan", label: "Mixed Scan" },
  { value: "solana_scalps", label: "Solana Scalps" },
  { value: "base_scalps", label: "Base Scalps" },
  { value: "solana_utility_swings", label: "Solana Swings" },
  { value: "base_utility_swings", label: "Base Swings" },
  { value: "kolWatchlist", label: "KOL Watch" },
  { value: "rug_filter_only", label: "Rug Filter" }] as const;

const CHAINS = [
  { value: "solana", label: "Solana" },
  { value: "base", label: "Base" }] as const;

const RISK_FILTERS = [
  { value: "all", label: "All risks" },
  { value: "green_yellow", label: "Green + Yellow" },
  { value: "green_only", label: "Green only" },
  { value: "include_brown", label: "Include Brown" },
  { value: "show_red", label: "Show Red" }] as const;

const TIME_WINDOWS = [
  { value: "6", label: "6h" },
  { value: "12", label: "12h" },
  { value: "24", label: "24h" },
  { value: "72", label: "72h" }] as const;

const LIQUIDITY_MARKS = [
  { value: 0, label: "$0" },
  { value: 5000, label: "$5K" },
  { value: 10000, label: "$10K" },
  { value: 50000, label: "$50K" },
  { value: 100000, label: "$100K" },
  { value: 200000, label: "$200K+" }] as const;

export type FilterState = {
  mode: string;
  chains: string[];
  riskFilter: string;
  minLiquidity: number;
  timeWindow: number;
};

export function FilterControls({
  filters,
  onChange,
  onScan,
  scanning,
  agentEnabled,
  onAgentToggle}: {
  filters: FilterState;
  onChange: (f: FilterState) => void;
  onScan: () => void;
  scanning: boolean;
  agentEnabled: boolean;
  onAgentToggle: (v: boolean) => void;
}) {
  function toggleChain(chain: string) {
    const next = filters.chains.includes(chain)
      ? filters.chains.filter((c) => c !== chain)
      : [...filters.chains, chain];
    onChange({ ...filters, chains: next });
  }

  return (
    <div className="space-y-3">
      {/* Mode pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Mode
        </span>
        {MODES.map((m) => (
          <button
            key={m.value}
            type="button"
            onClick={() => onChange({ ...filters, mode: m.value })}
            className={cn(
              "rounded px-2.5 py-1 text-xs font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              filters.mode === m.value
                ? "bg-foreground text-background"
                : "bg-secondary text-muted-foreground hover:text-foreground",
            )}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Filter row */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Chain chips */}
        <div className="flex items-center gap-1.5">
          {CHAINS.map((ch) => (
            <button
              key={ch.value}
              type="button"
              onClick={() => toggleChain(ch.value)}
              className={cn(
                "rounded px-2 py-0.5 text-[11px] font-mono font-semibold uppercase transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                filters.chains.includes(ch.value)
                  ? "bg-[color:var(--design-accent)] text-[color:var(--design-accent-foreground)]"
                  : "border border-border bg-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {ch.label}
            </button>
          ))}
        </div>

        {/* Risk filter */}
        <Select
          value={filters.riskFilter}
          onValueChange={(v) => onChange({ ...filters, riskFilter: v })}
        >
          <SelectTrigger className="h-7 border-border bg-card text-xs">
            <SelectValue placeholder="Risk filter" />
          </SelectTrigger>
          <SelectContent>
            {RISK_FILTERS.map((r) => (
              <SelectItem key={r.value} value={r.value}>
                {r.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Time window */}
        <div className="flex items-center gap-1">
          {TIME_WINDOWS.map((tw) => (
            <button
              key={tw.value}
              type="button"
              onClick={() =>
                onChange({ ...filters, timeWindow: Number(tw.value) })
              }
              className={cn(
                "rounded px-2 py-0.5 text-[11px] font-mono font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                filters.timeWindow === Number(tw.value)
                  ? "bg-foreground text-background"
                  : "bg-secondary text-muted-foreground hover:text-foreground",
              )}
            >
              {tw.label}
            </button>
          ))}
        </div>

        {/* Liquidity min */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <SlidersHorizontal className="h-3 w-3" />
          <span className="whitespace-nowrap">
            Min liq:{" "}
            <span className="font-mono font-medium text-foreground">
              {filters.minLiquidity >= 200000
                ? "$200K+"
                : `${(filters.minLiquidity / 1000).toFixed(0)}K`}
            </span>
          </span>
          <input
            type="range"
            min={0}
            max={200000}
            step={5000}
            value={filters.minLiquidity}
            onChange={(e) =>
              onChange({ ...filters, minLiquidity: Number(e.target.value) })
            }
            className="h-1 w-20 accent-[color:var(--design-accent)]"
          />
        </div>

        {/* Divider */}
        <div className="hidden h-5 w-px bg-border sm:block" />

        {/* Agent toggle */}
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex items-center gap-2">
              <Brain className="h-3.5 w-3.5 text-[color:var(--design-accent)]" />
              <span className="text-xs font-medium text-muted-foreground">
                Agent
              </span>
              <Switch
                checked={agentEnabled}
                onCheckedChange={onAgentToggle}
                size="sm"
              />
            </div>
          </TooltipTrigger>
          <TooltipContent side="bottom" className="max-w-xs">
            When ON, CABAL adds commentary, R:R labels, and execution notes.
            When OFF, you only see raw scores and metrics.
          </TooltipContent>
        </Tooltip>

        {/* Run Scan */}
        <div className="ml-auto">
          <ShimmerButton
            onClick={onScan}
            disabled={scanning}
            shimmerColor="#10B981"
            background="#0A0A0A"
            className="h-8 px-4 text-xs font-semibold"
            data-testid="run-scan-btn"
          >
            <span className="flex items-center gap-1.5">
              <Search className="h-3.5 w-3.5" />
              {scanning ? "Scanning…" : "Run Scan"}
            </span>
          </ShimmerButton>
        </div>
      </div>
    </div>
  );
}
