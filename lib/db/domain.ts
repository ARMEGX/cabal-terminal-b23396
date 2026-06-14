import {
  sqliteTable,
  text,
  integer,
  real,
  index,
  uniqueIndex} from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";
import { user } from "./schema";

// ─── Projects ───────────────────────────────────────────────────────────────

export const projects = sqliteTable(
  "projects",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
    updatedAt: integer("updated_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),

    // Display / identity
    name: text("name").notNull(),
    ticker: text("ticker").notNull(),
    chain: text("chain").notNull(), // "solana" | "base"
    narrative: text("narrative").notNull(), // "perps_infra", "points_airdrop", "gaming", "rwa", …
    mode: text("mode").notNull(), // "solana_scalps", "base_scalps", "solana_utility_swings", …
    status: text("status").notNull().default("active"), // "active" | "paused" | "archived"
    thesisSummary: text("thesis_summary"), // human-written or AI-generated paragraph

    // Risk & score
    riskColor: text("risk_color").notNull(), // "green" | "yellow" | "brown" | "red"
    projectScore: integer("project_score").notNull(), // 0-100

    // Social / KOL metrics
    socialScore: integer("social_score").notNull(),
    kolMentions: integer("kol_mentions").notNull(),
    retailMentions: integer("retail_mentions").notNull(),
    engagementTrend: text("engagement_trend").notNull(), // "accelerating" | "stable" | "declining"

    // Security & rug-risk
    rugRiskScore: integer("rug_risk_score").notNull(),
    rugRiskBand: text("rug_risk_band").notNull(), // "green" | "yellow" | "brown" | "red"
    liquidityUsd: real("liquidity_usd").notNull(),
    liquidityToMcapRatio: real("liquidity_to_mcap_ratio").notNull(),
    lpStatus: text("lp_status").notNull(), // "locked" | "unlocked" | "burned" | "unknown"
    lpLockDurationDays: integer("lp_lock_duration_days"),
    holderCount: integer("holder_count").notNull(),
    top1Pct: real("top1_pct").notNull(),
    top3Pct: real("top3_pct").notNull(),
    top10Pct: real("top10_pct").notNull(),
    mintAuthorityActive: integer("mint_authority_active", {
      mode: "boolean"}).notNull(),
    freezeOrBlacklistFunctions: integer("freeze_or_blacklist_functions", {
      mode: "boolean"}).notNull(),
    creatorWalletRiskScore: integer("creator_wallet_risk_score").notNull(),
    creatorPastRugsCount: integer("creator_past_rugs_count").notNull(),

    // Risk-Reward profile
    baseCaseUpsidePct: real("base_case_upside_pct").notNull(),
    moonCaseUpsidePct: real("moon_case_upside_pct").notNull(),
    downsideRiskPct: real("downside_risk_pct").notNull(),
    rrLabel: text("rr_label").notNull(), // "attractive" | "neutral" | "unfavorable" | "avoid"

    // Execution
    suggestedPositionSizePct: real("suggested_position_size_pct").notNull(),
    suggestedTradeStyle: text("suggested_trade_style").notNull(), // "scalp" | "short_term_swing" | "long_term_hold"
    timeHorizonDays: integer("time_horizon_days").notNull(),

    // Gamification
    difficulty: text("difficulty").notNull(), // "easy" | "medium" | "hard" | "expert"
    badgeHint: text("badge_hint")},
  (table) => [
    index("idx_projects_chain").on(table.chain),
    index("idx_projects_risk_color").on(table.riskColor),
    index("idx_projects_mode").on(table.mode),
    index("idx_projects_user_id").on(table.userId),
    index("idx_projects_project_score").on(table.projectScore)]
);

// ─── Alerts ─────────────────────────────────────────────────────────────────

export const alerts = sqliteTable(
  "alerts",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    projectId: text("project_id").references(() => projects.id, {
      onDelete: "cascade"}),

    type: text("type").notNull(), // "lp_unlock", "kol_follow", "rug_warning", "price_spike", "holder_shift"
    title: text("title").notNull(),
    description: text("description"),
    severity: text("severity").notNull(), // "info" | "warning" | "critical"
    status: text("status").notNull().default("unread"), // "unread" | "read" | "dismissed"
  },
  (table) => [
    index("idx_alerts_user_id").on(table.userId),
    index("idx_alerts_type").on(table.type),
    index("idx_alerts_project_id").on(table.projectId),
    index("idx_alerts_severity").on(table.severity)]
);

// ─── User Settings ──────────────────────────────────────────────────────────

export const userSettings = sqliteTable(
  "user_settings",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
    updatedAt: integer("updated_at", { mode: "timestamp" })
      .notNull()
      .$defaultFn(() => new Date()),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),

    name: text("name"), // user-facing label e.g. "Default workspace"
    description: text("description"),
    status: text("status").notNull().default("active"),

    // Multi-select fields stored as JSON arrays
    defaultChains: text("default_chains", { mode: "json" })
      .$type<string[]>()
      .notNull()
      .default(sql`'["solana","base"]'`),
    kolWatchlist: text("kol_watchlist", { mode: "json" })
      .$type<string[]>()
      .notNull()
      .default(sql`'[]'`),
    notificationPrefs: text("notification_prefs", { mode: "json" })
      .$type<string[]>()
      .notNull()
      .default(sql`'["lp_unlock","rug_warning"]'`),

    // Scalar preferences
    riskTolerance: text("risk_tolerance").notNull().default("moderate"), // "conservative" | "moderate" | "aggressive" | "degen"
    defaultMode: text("default_mode").notNull().default("mixed_scan"), // "solana_scalps" | "base_scalps" | "mixed_scan" | …
    agentEnabled: integer("agent_enabled", { mode: "boolean" })
      .notNull()
      .default(false)},
  (table) => [uniqueIndex("idx_user_settings_user_id").on(table.userId)]
);
