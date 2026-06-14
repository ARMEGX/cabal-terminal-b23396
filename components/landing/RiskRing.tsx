"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

interface RiskRingProps {
  score: number;
  band: "green" | "amber" | "brown" | "red";
  size?: number;
  strokeWidth?: number;
  animate?: boolean;
  className?: string;
}

const BAND_COLORS: Record<string, string> = {
  green: "var(--cabal-green)",
  amber: "var(--cabal-amber)",
  brown: "var(--cabal-brown)",
  red: "var(--cabal-red)"};

export function RiskRing({
  score,
  band,
  size = 120,
  strokeWidth = 6,
  animate = false,
  className}: RiskRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = useMotionValue(0);
  const smoothProgress = useSpring(progress, { damping: 30, stiffness: 80 });
  const dashOffset = useTransform(
    smoothProgress,
    [0, 100],
    [circumference, circumference * (1 - score / 100)],
  );
  const mounted = useRef(false);

  useEffect(() => {
    if (animate) {
      if (!mounted.current) {
        mounted.current = true;
        progress.set(0);
        const t = setTimeout(() => progress.set(score), 150);
        return () => clearTimeout(t);
      }
      progress.set(score);
    } else {
      progress.set(score);
    }
  }, [score, animate, progress]);

  const color = BAND_COLORS[band] ?? BAND_COLORS.green;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      aria-hidden="true"
      style={{ transform: "rotate(-90deg)" }}
    >
      {/* Track */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="var(--design-rule)"
        strokeWidth={strokeWidth}
        opacity={0.25}
      />
      {/* Animated arc */}
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        style={{ strokeDashoffset: dashOffset }}
      />
      {/* Glow ring */}
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth + 6}
        strokeLinecap="round"
        strokeDasharray={circumference}
        style={{ strokeDashoffset: dashOffset, opacity: 0.12, filter: "blur(4px)" }}
      />
    </svg>
  );
}
