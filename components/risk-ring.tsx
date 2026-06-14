"use client";

import { useEffect, useRef } from "react";

const RISK_COLORS: Record<string, string> = {
  green: "#22C55E",
  yellow: "#F59E0B",
  brown: "#92400E",
  red: "#EF4444"};

function getRiskColor(risk: string | null | undefined): string {
  return RISK_COLORS[risk ?? "yellow"] ?? RISK_COLORS.yellow;
}

interface RiskRingProps {
  score: number;
  riskColor: string;
  size?: number;
  strokeWidth?: number;
}

export function RiskRing({
  score,
  riskColor,
  size = 64,
  strokeWidth = 4}: RiskRingProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const color = getRiskColor(riskColor);
  const clampedScore = Math.max(0, Math.min(100, score ?? 0));
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (clampedScore / 100) * circumference;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;

    let animProgress = 0;
    const targetProgress = progress;
    let glowPhase = 0;
    let frameId: number;

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, size, size);

      // Background track
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = strokeWidth;
      ctx.stroke();

      // Progress arc
      if (animProgress > 0) {
        ctx.beginPath();
        ctx.arc(
          cx,
          cy,
          radius,
          -Math.PI / 2,
          -Math.PI / 2 + (animProgress / circumference) * 2 * Math.PI,
        );
        ctx.strokeStyle = color;
        ctx.lineWidth = strokeWidth;
        ctx.lineCap = "round";
        ctx.stroke();

        // Glow effect
        glowPhase += 0.03;
        const glowAlpha = 0.15 + Math.sin(glowPhase) * 0.1;
        ctx.beginPath();
        ctx.arc(
          cx,
          cy,
          radius,
          -Math.PI / 2,
          -Math.PI / 2 + (animProgress / circumference) * 2 * Math.PI,
        );
        ctx.strokeStyle = color;
        ctx.lineWidth = strokeWidth + 4;
        ctx.globalAlpha = glowAlpha;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Animate progress
      if (animProgress < targetProgress) {
        animProgress += Math.max(1, (targetProgress - animProgress) * 0.08);
        if (animProgress > targetProgress) animProgress = targetProgress;
      }

      frameId = requestAnimationFrame(draw);
    }

    frameId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frameId);
  }, [size, radius, circumference, progress, color, strokeWidth]);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <canvas
        ref={canvasRef}
        style={{ width: size, height: size }}
        className="block"
      />
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{ color }}
      >
        <span className="font-mono text-sm font-bold leading-none tabular-nums">
          {clampedScore}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-wider opacity-60">
          score
        </span>
      </div>
    </div>
  );
}

export { RISK_COLORS, getRiskColor };
