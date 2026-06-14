import { NextResponse, type NextRequest } from "next/server";
import { eq, and, desc, gt, sql } from "drizzle-orm";
import { requireSession, UnauthorizedError } from "@/lib/server/auth-utils";
import { db } from "@/lib/db";
import { projects, alerts } from "@/lib/db/domain";
import type { Project } from "@/lib/db/helpers";

export async function GET(_req: NextRequest) {
  try {
    const session = await requireSession();

    const userFilter = eq(projects.userId, session.userId);
    const alertFilter = eq(alerts.userId, session.userId);

    // "Score change in last 24h" → no previous_score column exists,
    // so approximate: projects updated in last 24h ordered by score.
    const dayAgo = new Date(Date.now() - 86_400_000);
    const recentFilter = and(userFilter, gt(projects.updatedAt, dayAgo));

    const [totalRows, riskGroups, avgRows, recentMovers, allTimeTop, alertCountRows] =
      await Promise.all([
        // Total projects
        db
          .select({ count: sql<number>`count(*)` })
          .from(projects)
          .where(userFilter),

        // Risk distribution
        db
          .select({
            riskColor: projects.riskColor,
            cnt: sql<number>`count(*)`})
          .from(projects)
          .where(userFilter)
          .groupBy(projects.riskColor),

        // Avg R:R ratio  (base_case / downside, guard against /0)
        db
          .select({
            avg: sql<number>`avg(cast(${projects.baseCaseUpsidePct} as real) / case when ${projects.downsideRiskPct} > 0 then ${projects.downsideRiskPct} else 1 end)`})
          .from(projects)
          .where(userFilter),

        // Top 5 recently-updated (proxy for "score change in last 24h")
        db
          .select()
          .from(projects)
          .where(recentFilter)
          .orderBy(desc(projects.projectScore))
          .limit(5),

        // Fallback: top 5 by score overall
        db
          .select()
          .from(projects)
          .where(userFilter)
          .orderBy(desc(projects.projectScore))
          .limit(5),

        // Alert count (all alerts for the user)
        db
          .select({ count: sql<number>`count(*)` })
          .from(alerts)
          .where(alertFilter)]);

    // Build risk distribution with all four bands
    const riskDistribution: { green: number; yellow: number; brown: number; red: number } = {
      green: 0,
      yellow: 0,
      brown: 0,
      red: 0};
    for (const row of riskGroups) {
      const key = row.riskColor as keyof typeof riskDistribution;
      if (key in riskDistribution) {
        riskDistribution[key] = Number(row.cnt);
      }
    }

    // If no recent movers, fall back to all-time top
    const topMovers: Project[] =
      recentMovers.length > 0 ? (recentMovers as Project[]) : (allTimeTop as Project[]);

    return NextResponse.json({
      totalProjects: Number(totalRows[0]?.count ?? 0),
      riskDistribution: riskDistribution,
      avgRrRatio: Math.round((Number(avgRows[0]?.avg ?? 0)) * 100) / 100,
      topMovers: topMovers,
      alertCount: Number(alertCountRows[0]?.count ?? 0)});
  } catch (err) {
    if (err instanceof UnauthorizedError) {
      return NextResponse.json({ error: err.message, code: "UNAUTHORIZED" }, { status: 401 });
    }
    console.error("[GET /api/dashboard/stats]", err);
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message, code: "INTERNAL" }, { status: 500 });
  }
}
