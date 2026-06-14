import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { requireSession, UnauthorizedError } from "@/lib/server/auth-utils";
import {
  listUserSettings,
  createUserSetting,
  updateUserSetting,
  type UserSetting} from "@/lib/db/helpers";

// ── Helpers ─────────────────────────────────────────────────────────────────

function formatSettings(row: UserSetting) {
  return {
    defaultChains: row.defaultChains ?? ["solana", "base"],
    riskTolerance: row.riskTolerance ?? "moderate",
    defaultMode: row.defaultMode ?? "mixed_scan",
    agentEnabled: row.agentEnabled ?? false,
    kolWatchlist: row.kolWatchlist ?? [],
    notificationPrefs: row.notificationPrefs ?? ["lp_unlock", "rug_warning"]};
}

const DEFAULT_SETTINGS = {
  defaultChains: ["solana", "base"] as string[],
  riskTolerance: "moderate",
  defaultMode: "mixed_scan",
  agentEnabled: false,
  kolWatchlist: [] as string[],
  notificationPrefs: ["lp_unlock", "rug_warning"] as string[]};

// ── GET /api/user/settings ──────────────────────────────────────────────────

export async function GET(_req: NextRequest) {
  try {
    const session = await requireSession();
    const { items } = await listUserSettings({ userId: session.userId, limit: 1 });
    const existing = items[0];

    if (!existing) {
      return NextResponse.json(DEFAULT_SETTINGS);
    }

    return NextResponse.json(formatSettings(existing));
  } catch (err) {
    if (err instanceof UnauthorizedError) {
      return NextResponse.json({ error: err.message, code: "UNAUTHORIZED" }, { status: 401 });
    }
    console.error("[GET /api/user/settings]", err);
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message, code: "INTERNAL" }, { status: 500 });
  }
}

// ── POST /api/user/settings (upsert) ────────────────────────────────────────

const updateSettingsBodySchema = z.object({
  defaultChains: z.array(z.string()).optional(),
  riskTolerance: z.string().optional(),
  defaultMode: z.string().optional(),
  agentEnabled: z.boolean().optional(),
  kolWatchlist: z.array(z.string()).optional(),
  notificationPrefs: z.unknown().optional()});

export async function POST(req: NextRequest) {
  try {
    const session = await requireSession();
    const body = (await req.json()) as unknown;
    const parsed = updateSettingsBodySchema.safeParse(body);
    if (!parsed.success) {
      const first = parsed.error.issues[0];
      const fieldMsg =
        first && first.path.length > 0
          ? `${String(first.path[first.path.length - 1])}: ${first.message}`
          : first?.message;
      return NextResponse.json(
        { error: fieldMsg ?? "Invalid input", code: "BAD_REQUEST", issues: parsed.error.issues },
        { status: 400 },
      );
    }

    // Map snake_case API keys → camelCase DB columns
    const patch: Record<string, unknown> = {};
    if (parsed.data.defaultChains !== undefined) patch.defaultChains = parsed.data.defaultChains;
    if (parsed.data.riskTolerance !== undefined) patch.riskTolerance = parsed.data.riskTolerance;
    if (parsed.data.defaultMode !== undefined) patch.defaultMode = parsed.data.defaultMode;
    if (parsed.data.agentEnabled !== undefined) patch.agentEnabled = parsed.data.agentEnabled;
    if (parsed.data.kolWatchlist !== undefined) patch.kolWatchlist = parsed.data.kolWatchlist;
    if (parsed.data.notificationPrefs !== undefined)
      patch.notificationPrefs = parsed.data.notificationPrefs;

    // Upsert: find existing settings row, or create one
    const { items } = await listUserSettings({ userId: session.userId, limit: 1 });
    const existing = items[0];

    let row: UserSetting;
    if (existing) {
      const updated = await updateUserSetting(existing.id, session.userId, patch as Partial<typeof existing>);
      if (!updated) {
        return NextResponse.json({ error: "Not found", code: "NOT_FOUND" }, { status: 404 });
      }
      row = updated;
    } else {
      row = await createUserSetting({
        ...patch,
        userId: session.userId} as Parameters<typeof createUserSetting>[0]);
    }

    return NextResponse.json({ ok: true, settings: formatSettings(row) });
  } catch (err) {
    if (err instanceof UnauthorizedError) {
      return NextResponse.json({ error: err.message, code: "UNAUTHORIZED" }, { status: 401 });
    }
    console.error("[POST /api/user/settings]", err);
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message, code: "INTERNAL" }, { status: 500 });
  }
}
