import { NextResponse, type NextRequest } from "next/server";
import { requireSession, UnauthorizedError } from "@/lib/server/auth-utils";
import { listProjects, type Project } from "@/lib/db/helpers";

function escapeCsvCell(value: unknown): string {
  if (value === null || value === undefined) return "";
  const str = String(value);
  if (str.includes(",") || str.includes('"') || str.includes("\n") || str.includes("\r")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function projectsToCsv(rows: Project[]): string {
  if (rows.length === 0) return "";
  const keys = Object.keys(rows[0] as object) as (keyof Project)[];
  const header = keys.join(",");
  const body = rows
    .map((row) => keys.map((k) => escapeCsvCell(row[k])).join(","))
    .join("\n");
  return `${header}\n${body}`;
}

export async function GET(req: NextRequest) {
  try {
    const session = await requireSession();
    const url = new URL(req.url);
    const format = url.searchParams.get("format") ?? "json";

    if (format !== "json" && format !== "csv") {
      return NextResponse.json(
        { error: "format must be 'json' or 'csv'", code: "BAD_REQUEST" },
        { status: 400 },
      );
    }

    // Fetch all projects for the user (max 200 per page, loop if needed)
    const allProjects: Project[] = [];
    let offset = 0;
    const pageSize = 200;
    let hasMore = true;

    while (hasMore) {
      const { items, total } = await listProjects({
        userId: session.userId,
        limit: pageSize,
        offset});
      allProjects.push(...items);
      offset += items.length;
      hasMore = items.length === pageSize && offset < total;
    }

    if (format === "csv") {
      const csv = projectsToCsv(allProjects);
      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": 'attachment; filename="projects.csv"'}});
    }

    // JSON format — contract requires { data: string }
    return NextResponse.json({ data: JSON.stringify(allProjects, null, 2) });
  } catch (err) {
    if (err instanceof UnauthorizedError) {
      return NextResponse.json({ error: err.message, code: "UNAUTHORIZED" }, { status: 401 });
    }
    console.error("[GET /api/export]", err);
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message, code: "INTERNAL" }, { status: 500 });
  }
}
