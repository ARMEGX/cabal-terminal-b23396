"use client";

import { useState, useEffect, useCallback } from "react";
import { fetchAlerts, createAlert, type AlertListResponse } from "@/lib/client/api";
import type { Alert } from "@/lib/db/helpers";
import { AnimatedList } from "@/components/registry/magicui/animated-list";
import { NumberTicker } from "@/components/registry/magicui/number-ticker";
import { GridPattern } from "@/components/registry/magicui/grid-pattern";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  Bell,
  AlertTriangle,
  Info,
  AlertCircle,
  Plus,
  RefreshCw,
  Shield,
  Users,
  TrendingUp,
  Clock} from "lucide-react";

const ALERT_TYPES = [
  { value: "lp_unlock", label: "LP Unlock", icon: <Shield className="h-3.5 w-3.5" /> },
  { value: "kol_follow", label: "KOL Follow", icon: <Users className="h-3.5 w-3.5" /> },
  { value: "rug_warning", label: "Rug Warning", icon: <AlertTriangle className="h-3.5 w-3.5" /> },
  { value: "price_spike", label: "Price Spike", icon: <TrendingUp className="h-3.5 w-3.5" /> },
  { value: "holder_shift", label: "Holder Shift", icon: <Users className="h-3.5 w-3.5" /> }] as const;

const SEVERITY_CONFIG: Record<string, { color: string; icon: React.ReactNode; label: string }> = {
  critical: {
    color: "#EF4444",
    icon: <AlertCircle className="h-4 w-4" />,
    label: "Critical"},
  warning: {
    color: "#F59E0B",
    icon: <AlertTriangle className="h-4 w-4" />,
    label: "Warning"},
  info: {
    color: "#6B7280",
    icon: <Info className="h-4 w-4" />,
    label: "Info"}};

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchAlerts(50, typeFilter !== "all" ? typeFilter : undefined);
      setAlerts(res.items ?? []);
      setTotal(res.total ?? 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load alerts");
    } finally {
      setLoading(false);
    }
  }, [typeFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const counts = alerts.reduce(
    (acc, a) => {
      const s = a.severity ?? "info";
      acc[s] = (acc[s] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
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
              Alert Feed
            </h1>
            <p className="mt-0.5 text-xs text-muted-foreground">
              <NumberTicker value={total} className="text-current"/> alerts tracked
            </p>
          </div>
          <div className="flex items-center gap-2">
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
            <CreateAlertDialog onCreated={load} />
          </div>
        </div>

        {/* Severity summary */}
        <div className="mb-4 grid grid-cols-3 gap-2">
          {(["critical", "warning", "info"] as const).map((sev) => {
            const config = SEVERITY_CONFIG[sev];
            return (
              <div key={sev} className="rounded border border-border bg-card p-3">
                <div className="flex items-center gap-1.5" style={{ color: config.color }}>
                  {config.icon}
                  <span className="text-[10px] font-semibold uppercase tracking-wider">
                    {config.label}
                  </span>
                </div>
                <span
                  className="mt-1 block font-mono text-xl font-bold tabular-nums"
                  style={{ color: config.color }}
                >
                  <NumberTicker value={counts[sev] ?? 0} className="text-current"/>
                </span>
              </div>
            );
          })}
        </div>

        {/* Type filter */}
        <div className="mb-4 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setTypeFilter("all")}
            className={cn(
              "rounded px-2.5 py-1 text-xs font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              typeFilter === "all"
                ? "bg-foreground text-background"
                : "bg-secondary text-muted-foreground hover:text-foreground",
            )}
          >
            All
          </button>
          {ALERT_TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setTypeFilter(t.value)}
              className={cn(
                "flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                typeFilter === t.value
                  ? "bg-foreground text-background"
                  : "bg-secondary text-muted-foreground hover:text-foreground",
              )}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div className="mb-4 rounded border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            {error}
          </div>
        )}

        {/* Alert list */}
        {loading ? (
          <div className="space-y-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-16 rounded" />
            ))}
          </div>
        ) : alerts.length === 0 ? (
          <div className="flex flex-col items-center py-20">
            <Bell className="h-12 w-12 text-muted-foreground/30" />
            <h3 className="mt-4 font-display text-base font-bold text-foreground">
              No alerts yet
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Alerts appear when on-chain events match your scan criteria.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {alerts.map((alert) => (
              <AlertRow key={alert.id} alert={alert} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function AlertRow({ alert }: { alert: Alert }) {
  const config = SEVERITY_CONFIG[alert.severity ?? "info"] ?? SEVERITY_CONFIG.info;
  const typeLabel =
    ALERT_TYPES.find((t) => t.value === alert.type)?.label ?? alert.type;

  return (
    <div className="flex items-start gap-3 rounded border border-border bg-card p-3 transition-colors hover:border-foreground/20">
      <div
        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded"
        style={{ backgroundColor: `${config.color}20`, color: config.color }}
      >
        {config.icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="font-display text-sm font-bold text-foreground truncate">
            {alert.title ?? "Alert"}
          </span>
          <Badge
            variant="outline"
            className="shrink-0 border-border px-1.5 py-0 text-[10px]"
          >
            {typeLabel}
          </Badge>
          <Badge
            variant="outline"
            className="shrink-0 px-1.5 py-0 text-[10px]"
            style={{ borderColor: `${config.color}40`, color: config.color }}
          >
            {config.label}
          </Badge>
        </div>
        {alert.description && (
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {alert.description}
          </p>
        )}
        <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
          <Clock className="h-3 w-3" />
          <span>
            {alert.createdAt
              ? new Date(alert.createdAt).toLocaleString()
              : "—"}
          </span>
        </div>
      </div>
    </div>
  );
}

function CreateAlertDialog({ onCreated }: { onCreated: () => void }) {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [type, setType] = useState("lp_unlock");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [severity, setSeverity] = useState("info");

  function reset() {
    setType("lp_unlock");
    setTitle("");
    setDescription("");
    setSeverity("info");
    setError(null);
  }

  async function handleSubmit() {
    if (!title.trim()) return;
    setSaving(true);
    setError(null);
    try {
      await createAlert({
        type,
        title: title.trim(),
        description: description.trim(),
        severity});
      setOpen(false);
      reset();
      onCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create alert");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (!v) reset();
      }}
    >
      <DialogTrigger asChild>
        <Button
          size="sm"
          className="h-8 bg-[color:var(--design-accent)] text-[color:var(--design-accent-foreground)] hover:bg-[color:var(--design-accent)]/90"
        >
          <Plus className="mr-1 h-3.5 w-3.5" />
          New Alert
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-display text-base">
            Create Alert
          </DialogTitle>
          <DialogDescription>
            Manually add an alert to your feed.
          </DialogDescription>
        </DialogHeader>

        {error && (
          <div className="rounded border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-500">
            {error}
          </div>
        )}

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-xs">Type</Label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger className="mt-1 h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ALERT_TYPES.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs">Severity</Label>
              <Select value={severity} onValueChange={setSeverity}>
                <SelectTrigger className="mt-1 h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="info">Info</SelectItem>
                  <SelectItem value="warning">Warning</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="alertTitle" className="text-xs">
              Title
            </Label>
            <Input
              id="alertTitle"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="LP unlock in 24h"
              className="mt-1 h-8 text-xs"
            />
          </div>
          <div>
            <Label htmlFor="alertDesc" className="text-xs">
              Description
            </Label>
            <Input
              id="alertDesc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Token EXMPL liquidity unlock scheduled…"
              className="mt-1 h-8 text-xs"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setOpen(false)}
            disabled={saving}
          >
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={handleSubmit}
            disabled={!title.trim() || saving}
            className="bg-[color:var(--design-accent)] text-[color:var(--design-accent-foreground)] hover:bg-[color:var(--design-accent)]/90"
          >
            {saving ? "Saving…" : "Create alert"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
