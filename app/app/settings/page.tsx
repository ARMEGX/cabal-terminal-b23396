"use client";

import { useState, useEffect } from "react";
import {
  fetchUserSettings,
  updateUserSettings,
  exportData,
  type UserSettingsResponse} from "@/lib/client/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { GridPattern } from "@/components/registry/magicui/grid-pattern";
import { cn } from "@/lib/utils";
import { signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import {
  Settings,
  Shield,
  Brain,
  Bell,
  Download,
  LogOut,
  Save,
  Loader2,
  CheckCircle2,
  X,
  Plus,
  Globe,
  SlidersHorizontal,
  Users} from "lucide-react";

const CHAINS = ["solana", "base"] as const;
const RISK_TOLERANCES = [
  { value: "conservative", label: "Conservative" },
  { value: "moderate", label: "Moderate" },
  { value: "aggressive", label: "Aggressive" },
  { value: "degen", label: "Degen" }] as const;
const MODES = [
  { value: "mixed_scan", label: "Mixed Scan" },
  { value: "solana_scalps", label: "Solana Scalps" },
  { value: "base_scalps", label: "Base Scalps" },
  { value: "solana_utility_swings", label: "Solana Swings" },
  { value: "base_utility_swings", label: "Base Swings" },
  { value: "kolWatchlist", label: "KOL Watch" },
  { value: "rug_filter_only", label: "Rug Filter" }] as const;
const NOTIFICATION_TYPES = [
  { value: "lp_unlock", label: "LP Unlocks" },
  { value: "rug_warning", label: "Rug Warnings" },
  { value: "kol_follow", label: "KOL Follows" },
  { value: "price_spike", label: "Price Spikes" },
  { value: "holder_shift", label: "Holder Shifts" }] as const;

export default function SettingsPage() {
  const router = useRouter();
  const [settings, setSettings] = useState<UserSettingsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [newKol, setNewKol] = useState("");

  // Editable state
  const [defaultChains, setDefaultChains] = useState<string[]>(["solana", "base"]);
  const [riskTolerance, setRiskTolerance] = useState("moderate");
  const [defaultMode, setDefaultMode] = useState("mixed_scan");
  const [agentEnabled, setAgentEnabled] = useState(false);
  const [kolWatchlist, setKolWatchlist] = useState<string[]>([]);
  const [notificationPrefs, setNotificationPrefs] = useState<string[]>(["lp_unlock", "rug_warning"]);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUserSettings();
      setSettings(data);
      setDefaultChains(data.defaultChains ?? ["solana", "base"]);
      setRiskTolerance(data.riskTolerance ?? "moderate");
      setDefaultMode(data.defaultMode ?? "mixed_scan");
      setAgentEnabled(data.agentEnabled ?? false);
      setKolWatchlist(data.kolWatchlist ?? []);
      setNotificationPrefs(
        Array.isArray(data.notificationPrefs)
          ? (data.notificationPrefs as string[])
          : ["lp_unlock", "rug_warning"],
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load settings");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSave() {
    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      await updateUserSettings({
        defaultChains: defaultChains,
        riskTolerance: riskTolerance,
        defaultMode: defaultMode,
        agentEnabled: agentEnabled,
        kolWatchlist: kolWatchlist,
        notificationPrefs: notificationPrefs as unknown as Record<string, unknown>});
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save settings");
    } finally {
      setSaving(false);
    }
  }

  function toggleChain(chain: string) {
    setDefaultChains((prev) =>
      prev.includes(chain) ? prev.filter((c) => c !== chain) : [...prev, chain],
    );
  }

  function toggleNotification(type: string) {
    setNotificationPrefs((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );
  }

  function addKol() {
    if (newKol.trim() && !kolWatchlist.includes(newKol.trim())) {
      setKolWatchlist((prev) => [...prev, newKol.trim()]);
      setNewKol("");
    }
  }

  function removeKol(kol: string) {
    setKolWatchlist((prev) => prev.filter((k) => k !== kol));
  }

  async function handleExport() {
    setExporting(true);
    try {
      const data = await exportData("json");
      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "cabal-export.json";
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Export failed");
    } finally {
      setExporting(false);
    }
  }

  async function handleSignOut() {
    setSigningOut(true);
    await signOut();
    router.push("/login");
    router.refresh();
  }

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
            Settings
          </h1>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Configure your scanning defaults, notifications, and KOL watchlist.
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            {error}
          </div>
        )}

        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-32 rounded" />
            ))}
          </div>
        ) : (
          <div className="space-y-5">
            {/* Scan Defaults */}
            <SettingsSection
              title="Scan Defaults"
              icon={<SlidersHorizontal className="h-4 w-4" />}
              description="Set the default mode and chains for your terminal scans."
            >
              <div className="space-y-3">
                <div>
                  <Label className="text-xs">Default Mode</Label>
                  <Select value={defaultMode} onValueChange={setDefaultMode}>
                    <SelectTrigger className="mt-1 h-9 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {MODES.map((m) => (
                        <SelectItem key={m.value} value={m.value}>
                          {m.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-xs">Default Chains</Label>
                  <div className="mt-1.5 flex gap-2">
                    {CHAINS.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => toggleChain(ch)}
                        className={cn(
                          "rounded px-3 py-1.5 text-xs font-mono font-semibold uppercase transition-colors",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          defaultChains.includes(ch)
                            ? "bg-[color:var(--design-accent)] text-[color:var(--design-accent-foreground)]"
                            : "border border-border bg-transparent text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-xs">Risk Tolerance</Label>
                  <Select value={riskTolerance} onValueChange={setRiskTolerance}>
                    <SelectTrigger className="mt-1 h-9 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {RISK_TOLERANCES.map((rt) => (
                        <SelectItem key={rt.value} value={rt.value}>
                          {rt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </SettingsSection>

            {/* AI Agent */}
            <SettingsSection
              title="AI Agent"
              icon={<Brain className="h-4 w-4" />}
              description="When enabled, CABAL adds commentary, R:R labels, and execution notes to your scans."
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-foreground">
                    Agent Commentary
                  </span>
                  <p className="text-xs text-muted-foreground">
                    AI-powered insights on every project card and detail view.
                  </p>
                </div>
                <Switch
                  checked={agentEnabled}
                  onCheckedChange={setAgentEnabled}
                />
              </div>
            </SettingsSection>

            {/* Notifications */}
            <SettingsSection
              title="Notifications"
              icon={<Bell className="h-4 w-4" />}
              description="Choose which alert types appear in your feed."
            >
              <div className="flex flex-wrap gap-2">
                {NOTIFICATION_TYPES.map((nt) => (
                  <button
                    key={nt.value}
                    type="button"
                    onClick={() => toggleNotification(nt.value)}
                    className={cn(
                      "rounded px-3 py-1.5 text-xs font-medium transition-colors",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      notificationPrefs.includes(nt.value)
                        ? "bg-foreground text-background"
                        : "border border-border bg-transparent text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {nt.label}
                  </button>
                ))}
              </div>
            </SettingsSection>

            {/* KOL Watchlist */}
            <SettingsSection
              title="KOL Watchlist"
              icon={<Users className="h-4 w-4" />}
              description="Track specific KOL wallets or handles for follow events."
            >
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    value={newKol}
                    onChange={(e) => setNewKol(e.target.value)}
                    placeholder="Add KOL wallet or handle"
                    className="h-8 text-xs"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addKol();
                      }
                    }}
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={addKol}
                    disabled={!newKol.trim()}
                    className="h-8"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </Button>
                </div>
                {kolWatchlist.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {kolWatchlist.map((kol, i) => (
                      <Badge
                        key={i}
                        variant="outline"
                        className="flex items-center gap-1 border-border px-2 py-0.5 font-mono text-[11px]"
                      >
                        {kol}
                        <button
                          type="button"
                          onClick={() => removeKol(kol)}
                          className="ml-0.5 text-muted-foreground hover:text-foreground"
                          aria-label={`Remove ${kol}`}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    No KOLs in watchlist. Add wallets or handles above.
                  </p>
                )}
              </div>
            </SettingsSection>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                onClick={handleSave}
                disabled={saving}
                className="bg-[color:var(--design-accent)] text-[color:var(--design-accent-foreground)] hover:bg-[color:var(--design-accent)]/90"
                data-testid="save-settings-btn"
              >
                {saving ? (
                  <>
                    <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                    Saving…
                  </>
                ) : saved ? (
                  <>
                    <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
                    Saved
                  </>
                ) : (
                  <>
                    <Save className="mr-1.5 h-3.5 w-3.5" />
                    Save settings
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                onClick={handleExport}
                disabled={exporting}
                className="h-9"
              >
                <Download className="mr-1.5 h-3.5 w-3.5" />
                {exporting ? "Exporting…" : "Export data (JSON)"}
              </Button>

              <Button
                variant="outline"
                onClick={handleSignOut}
                disabled={signingOut}
                className="h-9 text-destructive hover:text-destructive"
              >
                <LogOut className="mr-1.5 h-3.5 w-3.5" />
                {signingOut ? "Signing out…" : "Sign out"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SettingsSection({
  title,
  icon,
  description,
  children}: {
  title: string;
  icon: React.ReactNode;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded border border-border bg-card p-4">
      <div className="mb-3 flex items-center gap-2">
        <span className="text-[color:var(--design-accent)]">{icon}</span>
        <h2 className="font-display text-sm font-bold text-foreground">
          {title}
        </h2>
      </div>
      <p className="mb-3 text-xs text-muted-foreground">{description}</p>
      {children}
    </div>
  );
}
