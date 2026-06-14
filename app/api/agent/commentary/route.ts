import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { requireSession, UnauthorizedError } from "@/lib/server/auth-utils";
import { getProjectById } from "@/lib/db/helpers";
import { generateJson } from "@/lib/ai";

const commentaryRequestSchema = z.object({
  projectId: z.string().min(1, "project_id is required"),
  mode: z.string().min(1, "mode is required")});

type Commentary = {
  whyThisSetup: string;
  main_risks: string;
  how_to_play: string;
};

export async function POST(req: NextRequest) {
  try {
    const session = await requireSession();
    const body = (await req.json()) as unknown;
    const parsed = commentaryRequestSchema.safeParse(body);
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

    const project = await getProjectById(parsed.data.projectId, session.userId);
    if (!project) {
      return NextResponse.json({ error: "Not found", code: "NOT_FOUND" }, { status: 404 });
    }

    const fallback: Commentary = {
      whyThisSetup: `Score ${project.projectScore}/100 with ${project.riskColor} risk band on ${project.chain}. ${project.badgeHint ?? "Moderate opportunity."} Narrative: ${project.narrative}.`,
      main_risks: `Rug risk ${project.rugRiskScore} (${project.rugRiskBand}). ${project.mintAuthorityActive ? "Mint authority still active — inflation risk." : "Mint authority revoked."} Top 10 holders own ${project.top10Pct}%. ${project.creatorPastRugsCount > 0 ? `Creator has ${project.creatorPastRugsCount} past rug(s).` : "Creator has no past rugs."}`,
      how_to_play: `Suggested ${project.suggestedTradeStyle} with ${project.suggestedPositionSizePct}% position size over ${project.timeHorizonDays} days. Downside risk: ${project.downsideRiskPct}%. R:R label: ${project.rrLabel}.`};

    const systemPrompt = [
      "You are CABAL, a crypto trading analysis AI specialising in on-chain token evaluation.",
      "Return ONLY valid JSON with exactly three string keys: why_this_setup, main_risks, how_to_play.",
      "Each value must be 1-3 concise, actionable sentences. No markdown, no code fences, no extra keys."].join(" ");

    const projectContext = [
      `Name: ${project.name} (${project.ticker})`,
      `Chain: ${project.chain} | Narrative: ${project.narrative} | Mode context: ${parsed?.data?.mode}`,
      `Risk: ${project.riskColor} (rug risk ${project.rugRiskScore}/100) | Score: ${project.projectScore}/100`,
      `Social: score ${project.socialScore}, KOL mentions ${project.kolMentions}, retail ${project.retailMentions}, trend ${project.engagementTrend}`,
      `Liquidity: $${(project.liquidityUsd ?? 0).toLocaleString()}, MC ratio ${project.liquidityToMcapRatio}`,
      `LP: ${project.lpStatus}${project.lpLockDurationDays ? `, locked ${project.lpLockDurationDays}d` : ""}`,
      `Holders: ${project.holderCount}, top1 ${project.top1Pct}%, top3 ${project.top3Pct}%, top10 ${project.top10Pct}%`,
      `Contract: mint_auth ${project.mintAuthorityActive ? "active" : "revoked"}, freeze/blacklist ${project.freezeOrBlacklistFunctions ? "present" : "absent"}`,
      `Creator: risk score ${project.creatorWalletRiskScore}, past rugs ${project.creatorPastRugsCount}`,
      `R:R: base +${project.baseCaseUpsidePct}%, moon +${project.moonCaseUpsidePct}%, down ${project.downsideRiskPct}%, label ${project.rrLabel}`,
      `Execution: ${project.suggestedTradeStyle}, size ${project.suggestedPositionSizePct}%, horizon ${project.timeHorizonDays}d, difficulty ${project.difficulty}`,
      project.thesisSummary ? `Thesis: ${project.thesisSummary}` : ""]
      .filter(Boolean)
      .join("\n");

    const { value } = await generateJson<Commentary>({
      system: systemPrompt,
      prompt: `Analyse this project and provide your trading commentary.\n\n${projectContext}`,
      fallback: fallback as Commentary & string,
      maxTokens: 600,
      temperature: 0.6});

    return NextResponse.json({ ok: true, commentary: value });
  } catch (err) {
    if (err instanceof UnauthorizedError) {
      return NextResponse.json({ error: err.message, code: "UNAUTHORIZED" }, { status: 401 });
    }
    console.error("[POST /api/agent/commentary]", err);
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message, code: "INTERNAL" }, { status: 500 });
  }
}
