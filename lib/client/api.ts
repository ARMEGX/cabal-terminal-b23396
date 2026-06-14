"use client";

import type { Project, Alert, UserSetting } from "@/lib/db/helpers";

// ── Safe fetch wrapper ──────────────────────────────────────────────────────

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, init);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    let message = text;
    try {
      message = JSON.parse(text)?.error ?? text;
    } catch {
      /* keep text */
    }
    throw new Error(message || `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

// ── Projects ────────────────────────────────────────────────────────────────

export type ProjectFilters = {
  mode?: string;
  chain?: string;
  risk_filter?: string;
  min_liquidity?: number;
  time_window_hours?: number;
  sort_by?: string;
  sort_order?: string;
  page?: number;
  limit?: number;
};

export type ProjectListResponse = {
  items: Project[];
  total: number;
  page: number;
  limit: number;
};

export type ProjectDetailResponse = {
  item: Project;
};

export async function fetchProjects(
  filters: ProjectFilters = {},
): Promise<ProjectListResponse> {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(filters)) {
    if (v !== undefined && v !== null && v !== "") {
      params.set(k, String(v));
    }
  }
  const qs = params.toString();
  return apiFetch<ProjectListResponse>(`/api/projects${qs ? `?${qs}` : ""}`);
}

export async function fetchProject(id: string): Promise<ProjectDetailResponse> {
  return apiFetch<ProjectDetailResponse>(`/api/projects/${id}`);
}

export async function createProject(
  data: Record<string, unknown>,
): Promise<{ ok: boolean; item: Project; id: string }> {
  return apiFetch("/api/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)});
}

// ── Agent ───────────────────────────────────────────────────────────────────

export type AgentCommentary = {
  whyThisSetup: string;
  mainRisks: string;
  howToPlay: string;
};

export async function fetchAgentCommentary(
  projectId: string,
  mode: string,
): Promise<{ ok: boolean; commentary: AgentCommentary }> {
  return apiFetch("/api/agent/commentary", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ projectId: projectId, mode })});
}

// ── Alerts ──────────────────────────────────────────────────────────────────

export type AlertListResponse = {
  items: Alert[];
  total: number;
};

export async function fetchAlerts(
  limit = 20,
  type?: string,
): Promise<AlertListResponse> {
  const params = new URLSearchParams();
  params.set("limit", String(limit));
  if (type) params.set("type", type);
  return apiFetch<AlertListResponse>(`/api/alerts?${params.toString()}`);
}

export async function createAlert(data: {
  type: string;
  title: string;
  description: string;
  severity: string;
  projectId?: string;
}): Promise<{ ok: boolean; item: Alert; id: string }> {
  return apiFetch("/api/alerts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)});
}

// ── Dashboard Stats ─────────────────────────────────────────────────────────

export type DashboardStats = {
  totalProjects: number;
  riskDistribution: { green: number; yellow: number; brown: number; red: number };
  avgRrRatio: number;
  topMovers: Project[];
  alertCount: number;
};

export async function fetchDashboardStats(): Promise<DashboardStats> {
  return apiFetch<DashboardStats>("/api/dashboard/stats");
}

// ── User Settings ───────────────────────────────────────────────────────────

export type UserSettingsResponse = {
  defaultChains: string[];
  riskTolerance: string;
  defaultMode: string;
  agentEnabled: boolean;
  kolWatchlist: string[];
  notificationPrefs: Record<string, unknown>;
};

export async function fetchUserSettings(): Promise<UserSettingsResponse> {
  return apiFetch<UserSettingsResponse>("/api/user/settings");
}

export async function updateUserSettings(
  data: Partial<UserSettingsResponse>,
): Promise<{ ok: boolean; settings: UserSettingsResponse }> {
  return apiFetch("/api/user/settings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)});
}

// ── Export ───────────────────────────────────────────────────────────────────

export async function exportData(format: "json" | "csv"): Promise<string> {
  const res = await fetch(`/api/export?format=${format}`);
  if (!res.ok) throw new Error(`Export failed: HTTP ${res.status}`);
  const data = await res.json();
  return data.data as string;
}
