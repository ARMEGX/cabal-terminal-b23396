"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription} from "@/components/ui/dialog";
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
import { createProject } from "@/lib/client/api";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Loader2 } from "lucide-react";

const CHAINS = ["solana", "base"] as const;
const RISK_COLORS = ["green", "yellow", "brown", "red"] as const;
const MODES = [
  "solana_scalps",
  "base_scalps",
  "solana_utility_swings",
  "base_utility_swings",
  "kolWatchlist",
  "rug_filter_only",
  "mixed_scan"] as const;
const NARRATIVES = [
  "perps_infra",
  "points_airdrop",
  "gaming",
  "rwa",
  "defi",
  "meme",
  "ai",
  "infrastructure",
  "social",
  "privacy"] as const;
const ENGAGEMENT_TRENDS = ["accelerating", "stable", "declining"] as const;
const RR_LABELS = ["attractive", "neutral", "unfavorable", "avoid"] as const;
const TRADE_STYLES = ["scalp", "short_term_swing", "long_term_hold"] as const;
const DIFFICULTIES = ["easy", "medium", "hard", "expert"] as const;

export function CreateProjectDialog({
  onCreated}: {
  onCreated: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Essential fields
  const [name, setName] = useState("");
  const [ticker, setTicker] = useState("");
  const [chain, setChain] = useState<string>("solana");
  const [narrative, setNarrative] = useState<string>("defi");
  const [mode, setMode] = useState<string>("mixed_scan");
  const [riskColor, setRiskColor] = useState<string>("yellow");
  const [projectScore, setProjectScore] = useState("50");
  const [thesisSummary, setThesisSummary] = useState("");

  // Social
  const [socialScore, setSocialScore] = useState("50");
  const [kolMentions, setKolMentions] = useState("0");
  const [retailMentions, setRetailMentions] = useState("0");
  const [engagementTrend, setEngagementTrend] = useState<string>("stable");

  // Security
  const [rugRiskScore, setRugRiskScore] = useState("50");
  const [rugRiskBand, setRugRiskBand] = useState<string>("yellow");
  const [liquidityUsd, setLiquidityUsd] = useState("10000");
  const [lpStatus, setLpStatus] = useState<string>("unknown");
  const [holderCount, setHolderCount] = useState("100");
  const [mintAuthorityActive, setMintAuthorityActive] = useState(false);
  const [freezeOrBlacklist, setFreezeOrBlacklist] = useState(false);

  // R:R
  const [baseCase, setBaseCase] = useState("50");
  const [moonCase, setMoonCase] = useState("200");
  const [downside, setDownside] = useState("30");
  const [rrLabel, setRrLabel] = useState<string>("neutral");

  // Execution
  const [positionSize, setPositionSize] = useState("1.5");
  const [tradeStyle, setTradeStyle] = useState<string>("short_term_swing");
  const [timeHorizon, setTimeHorizon] = useState("3");
  const [difficulty, setDifficulty] = useState<string>("medium");

  function reset() {
    setName("");
    setTicker("");
    setChain("solana");
    setNarrative("defi");
    setMode("mixed_scan");
    setRiskColor("yellow");
    setProjectScore("50");
    setThesisSummary("");
    setSocialScore("50");
    setKolMentions("0");
    setRetailMentions("0");
    setEngagementTrend("stable");
    setRugRiskScore("50");
    setRugRiskBand("yellow");
    setLiquidityUsd("10000");
    setLpStatus("unknown");
    setHolderCount("100");
    setMintAuthorityActive(false);
    setFreezeOrBlacklist(false);
    setBaseCase("50");
    setMoonCase("200");
    setDownside("30");
    setRrLabel("neutral");
    setPositionSize("1.5");
    setTradeStyle("short_term_swing");
    setTimeHorizon("3");
    setDifficulty("medium");
    setError(null);
  }

  const isValid = name.trim().length > 0 && ticker.trim().length > 0;

  async function handleSubmit() {
    if (!isValid) return;
    setSaving(true);
    setError(null);
    try {
      await createProject({
        name: name.trim(),
        ticker: (ticker.trim() ?? "").toUpperCase(),
        chain,
        narrative,
        mode,
        riskColor,
        projectScore: Number(projectScore),
        thesisSummary: thesisSummary.trim() || null,
        socialScore: Number(socialScore),
        kolMentions: Number(kolMentions),
        retailMentions: Number(retailMentions),
        engagementTrend,
        rugRiskScore: Number(rugRiskScore),
        rugRiskBand: riskColor,
        liquidityUsd: Number(liquidityUsd),
        liquidityToMcapRatio: 0.1,
        lpStatus,
        lpLockDurationDays: null,
        holderCount: Number(holderCount),
        top1Pct: 5,
        top3Pct: 15,
        top10Pct: 30,
        mintAuthorityActive,
        freezeOrBlacklistFunctions: freezeOrBlacklist,
        creatorWalletRiskScore: 20,
        creatorPastRugsCount: 0,
        baseCaseUpsidePct: Number(baseCase),
        moonCaseUpsidePct: Number(moonCase),
        downsideRiskPct: Number(downside),
        rrLabel,
        suggestedPositionSizePct: Number(positionSize),
        suggestedTradeStyle: tradeStyle,
        timeHorizonDays: Number(timeHorizon),
        difficulty});
      setOpen(false);
      reset();
      onCreated();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to save project",
      );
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
          className="bg-[color:var(--design-accent)] text-[color:var(--design-accent-foreground)] hover:bg-[color:var(--design-accent)]/90"
          data-testid="add-project-btn"
        >
          <Plus className="mr-1 h-3.5 w-3.5" />
          Add Token
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-base">
            Add token to watchlist
          </DialogTitle>
          <DialogDescription>
            Enter on-chain and social data for a token project.
          </DialogDescription>
        </DialogHeader>

        {error && (
          <div className="rounded border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-500">
            {error}
          </div>
        )}

        <div className="space-y-4">
          {/* Identity */}
          <FieldGroup label="Identity">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="name" className="text-xs">
                  Name
                </Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Example Protocol"
                  className="mt-1 h-8 text-xs"
                />
              </div>
              <div>
                <Label htmlFor="ticker" className="text-xs">
                  Ticker
                </Label>
                <Input
                  id="ticker"
                  value={ticker}
                  onChange={(e) => setTicker(e.target.value)}
                  placeholder="EXMPL"
                  className="mt-1 h-8 font-mono text-xs"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <Label className="text-xs">Chain</Label>
                <Select value={chain} onValueChange={setChain}>
                  <SelectTrigger className="mt-1 h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CHAINS.map((c) => (
                      <SelectItem key={c} value={c}>
                        {(c.charAt(0) ?? "").toUpperCase() + c.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs">Narrative</Label>
                <Select value={narrative} onValueChange={setNarrative}>
                  <SelectTrigger className="mt-1 h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {NARRATIVES.map((n) => (
                      <SelectItem key={n} value={n}>
                        {n.replace(/_/g, " ")}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs">Mode</Label>
                <Select value={mode} onValueChange={setMode}>
                  <SelectTrigger className="mt-1 h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {MODES.map((m) => (
                      <SelectItem key={m} value={m}>
                        {m.replace(/_/g, " ")}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </FieldGroup>

          {/* Risk & Score */}
          <FieldGroup label="Risk & Score">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <Label className="text-xs">Risk Band</Label>
                <Select value={riskColor} onValueChange={setRiskColor}>
                  <SelectTrigger className="mt-1 h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {RISK_COLORS.map((rc) => (
                      <SelectItem key={rc} value={rc}>
                        {(rc.charAt(0) ?? "").toUpperCase() + rc.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="score" className="text-xs">
                  Score (0-100)
                </Label>
                <Input
                  id="score"
                  type="number"
                  min={0}
                  max={100}
                  value={projectScore}
                  onChange={(e) => setProjectScore(e.target.value)}
                  className="mt-1 h-8 font-mono text-xs"
                />
              </div>
              <div>
                <Label htmlFor="rug" className="text-xs">
                  Rug Risk (0-100)
                </Label>
                <Input
                  id="rug"
                  type="number"
                  min={0}
                  max={100}
                  value={rugRiskScore}
                  onChange={(e) => setRugRiskScore(e.target.value)}
                  className="mt-1 h-8 font-mono text-xs"
                />
              </div>
            </div>
          </FieldGroup>

          {/* Social */}
          <FieldGroup label="Social Metrics">
            <div className="grid grid-cols-4 gap-3">
              <div>
                <Label htmlFor="sscore" className="text-xs">
                  Score
                </Label>
                <Input
                  id="sscore"
                  type="number"
                  min={0}
                  max={100}
                  value={socialScore}
                  onChange={(e) => setSocialScore(e.target.value)}
                  className="mt-1 h-8 font-mono text-xs"
                />
              </div>
              <div>
                <Label htmlFor="kol" className="text-xs">
                  KOL
                </Label>
                <Input
                  id="kol"
                  type="number"
                  min={0}
                  value={kolMentions}
                  onChange={(e) => setKolMentions(e.target.value)}
                  className="mt-1 h-8 font-mono text-xs"
                />
              </div>
              <div>
                <Label htmlFor="retail" className="text-xs">
                  Retail
                </Label>
                <Input
                  id="retail"
                  type="number"
                  min={0}
                  value={retailMentions}
                  onChange={(e) => setRetailMentions(e.target.value)}
                  className="mt-1 h-8 font-mono text-xs"
                />
              </div>
              <div>
                <Label className="text-xs">Trend</Label>
                <Select
                  value={engagementTrend}
                  onValueChange={setEngagementTrend}
                >
                  <SelectTrigger className="mt-1 h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ENGAGEMENT_TRENDS.map((t) => (
                      <SelectItem key={t} value={t}>
                        {(t.charAt(0) ?? "").toUpperCase() + t.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </FieldGroup>

          {/* Liquidity & Holders */}
          <FieldGroup label="Liquidity & Holders">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <Label htmlFor="liq" className="text-xs">
                  Liq (USD)
                </Label>
                <Input
                  id="liq"
                  type="number"
                  min={0}
                  value={liquidityUsd}
                  onChange={(e) => setLiquidityUsd(e.target.value)}
                  className="mt-1 h-8 font-mono text-xs"
                />
              </div>
              <div>
                <Label className="text-xs">LP Status</Label>
                <Select value={lpStatus} onValueChange={setLpStatus}>
                  <SelectTrigger className="mt-1 h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["locked", "unlocked", "burned", "unknown"].map((s) => (
                      <SelectItem key={s} value={s}>
                        {(s.charAt(0) ?? "").toUpperCase() + s.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="holders" className="text-xs">
                  Holders
                </Label>
                <Input
                  id="holders"
                  type="number"
                  min={0}
                  value={holderCount}
                  onChange={(e) => setHolderCount(e.target.value)}
                  className="mt-1 h-8 font-mono text-xs"
                />
              </div>
            </div>
            <div className="flex gap-4 mt-1">
              <label className="flex items-center gap-2 text-xs text-muted-foreground">
                <Switch
                  checked={mintAuthorityActive}
                  onCheckedChange={setMintAuthorityActive}
                  size="sm"
                />
                Mint auth active
              </label>
              <label className="flex items-center gap-2 text-xs text-muted-foreground">
                <Switch
                  checked={freezeOrBlacklist}
                  onCheckedChange={setFreezeOrBlacklist}
                  size="sm"
                />
                Freeze/blacklist
              </label>
            </div>
          </FieldGroup>

          {/* R:R Profile */}
          <FieldGroup label="Risk-Reward Profile">
            <div className="grid grid-cols-4 gap-3">
              <div>
                <Label htmlFor="base" className="text-xs">
                  Base %
                </Label>
                <Input
                  id="base"
                  type="number"
                  value={baseCase}
                  onChange={(e) => setBaseCase(e.target.value)}
                  className="mt-1 h-8 font-mono text-xs"
                />
              </div>
              <div>
                <Label htmlFor="moon" className="text-xs">
                  Moon %
                </Label>
                <Input
                  id="moon"
                  type="number"
                  value={moonCase}
                  onChange={(e) => setMoonCase(e.target.value)}
                  className="mt-1 h-8 font-mono text-xs"
                />
              </div>
              <div>
                <Label htmlFor="down" className="text-xs">
                  Down %
                </Label>
                <Input
                  id="down"
                  type="number"
                  value={downside}
                  onChange={(e) => setDownside(e.target.value)}
                  className="mt-1 h-8 font-mono text-xs"
                />
              </div>
              <div>
                <Label className="text-xs">R:R Label</Label>
                <Select value={rrLabel} onValueChange={setRrLabel}>
                  <SelectTrigger className="mt-1 h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {RR_LABELS.map((l) => (
                      <SelectItem key={l} value={l}>
                        {(l.charAt(0) ?? "").toUpperCase() + l.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </FieldGroup>

          {/* Execution */}
          <FieldGroup label="Execution">
            <div className="grid grid-cols-4 gap-3">
              <div>
                <Label htmlFor="size" className="text-xs">
                  Size %
                </Label>
                <Input
                  id="size"
                  type="number"
                  step="0.1"
                  min={0}
                  max={100}
                  value={positionSize}
                  onChange={(e) => setPositionSize(e.target.value)}
                  className="mt-1 h-8 font-mono text-xs"
                />
              </div>
              <div>
                <Label className="text-xs">Style</Label>
                <Select value={tradeStyle} onValueChange={setTradeStyle}>
                  <SelectTrigger className="mt-1 h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {TRADE_STYLES.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s.replace(/_/g, " ")}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="horizon" className="text-xs">
                  Days
                </Label>
                <Input
                  id="horizon"
                  type="number"
                  min={1}
                  value={timeHorizon}
                  onChange={(e) => setTimeHorizon(e.target.value)}
                  className="mt-1 h-8 font-mono text-xs"
                />
              </div>
              <div>
                <Label className="text-xs">Difficulty</Label>
                <Select value={difficulty} onValueChange={setDifficulty}>
                  <SelectTrigger className="mt-1 h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DIFFICULTIES.map((d) => (
                      <SelectItem key={d} value={d}>
                        {(d.charAt(0) ?? "").toUpperCase() + d.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </FieldGroup>

          {/* Thesis */}
          <div>
            <Label htmlFor="thesis" className="text-xs">
              Thesis (optional)
            </Label>
            <Textarea
              id="thesis"
              value={thesisSummary}
              onChange={(e) => setThesisSummary(e.target.value)}
              placeholder="Early Solana perps infra with strong KOL momentum…"
              rows={3}
              className="mt-1 text-xs"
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
            disabled={!isValid || saving}
            className="bg-[color:var(--design-accent)] text-[color:var(--design-accent-foreground)] hover:bg-[color:var(--design-accent)]/90"
            data-testid="save-project-btn"
          >
            {saving ? (
              <>
                <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" />
                Saving…
              </>
            ) : (
              "Add to watchlist"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function FieldGroup({
  label,
  children}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </legend>
      {children}
    </fieldset>
  );
}
