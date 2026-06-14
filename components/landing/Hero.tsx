"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { HyperText } from "@/components/registry/magicui/hyper-text";
import { ShimmerButton } from "@/components/registry/magicui/shimmer-button";
import { DotPattern } from "@/components/registry/magicui/dot-pattern";
import { RiskRing } from "@/components/landing/RiskRing";

const DEMO_CYCLES = [
  { band: "green" as const, score: 87, ticker: "$JUP" },
  { band: "amber" as const, score: 62, ticker: "$AERO" },
  { band: "brown" as const, score: 38, ticker: "$NORMIE" },
  { band: "red" as const, score: 14, ticker: "$RUGPROJ" }];

export default function Hero() {
  const router = useRouter();
  const [cycleIndex, setCycleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCycleIndex((prev) => (prev + 1) % DEMO_CYCLES.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const current = DEMO_CYCLES[cycleIndex];

  const bandLabel: Record<string, string> = {
    green: "GREEN",
    amber: "YELLOW",
    brown: "BROWN",
    red: "RED"};

  return (
    <section className="relative isolate min-h-screen overflow-hidden border-b border-[color:var(--design-rule)]">
      {/* Photo backdrop */}
      <Image
        src="/landing/hero_bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Dark scrim */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-black/85"
      />
      {/* Dot grid texture */}
      <DotPattern
        aria-hidden
        className="pointer-events-none absolute inset-0 text-white opacity-[0.08] [mask-image:radial-gradient(ellipse_at_center,white,transparent_70%)]"
        width={22}
        height={22}
        cx={1}
        cy={1}
        cr={0.6}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[var(--design-container)] items-center px-6 lg:px-10">
        <div className="grid w-full items-center gap-8 py-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Left — copy + CTAs */}
          <div>
            <HyperText
              as="h1"
              className="font-display text-[clamp(2.25rem,5vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.02em] text-white py-0"
              duration={1200}
              delay={400}
              animateOnHover={false}
            >
              Every token looks like a winner until you check the contract.
            </HyperText>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.6, ease: "easeOut" }}
              className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg"
            >
              Scan Solana and Base tokens. Structured risk, R:R, and execution
              readiness — not vibes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7, duration: 0.6, ease: "easeOut" }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <ShimmerButton
                shimmerColor="#FF6B2B"
                background="rgba(255, 107, 43, 1)"
                borderRadius="8px"
                shimmerDuration="3s"
                className="px-7 py-3.5 text-sm font-semibold tracking-wide"
                onClick={() => router.push("/app")}
              >
                Open the terminal
              </ShimmerButton>
              <a
                href="#project-cards"
                className="inline-flex items-center gap-2 border border-white/15 px-5 py-3 text-sm font-medium text-white/70 transition-colors hover:border-white/30 hover:text-white"
                style={{ borderRadius: "var(--radius)" }}
              >
                See it in action
                <span className="font-mono text-xs text-white/35">↓</span>
              </a>
            </motion.div>
          </div>

          {/* Right — cycling risk ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
            className="hidden items-center justify-center lg:flex"
          >
            <div className="relative">
              <RiskRing
                score={current.score}
                band={current.band}
                size={260}
                strokeWidth={8}
                animate
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.ticker}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="absolute inset-0 flex flex-col items-center justify-center"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">
                    {current.ticker}
                  </span>
                  <span className="mt-1 font-display text-5xl font-bold tabular-nums text-white">
                    {current.score}
                  </span>
                  <span
                    className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em]"
                    style={{ color: `var(--cabal-${current.band})` }}
                  >
                    {bandLabel[current.band]}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--cabal-accent) 50%, transparent)",
          opacity: 0.25}}
      />
    </section>
  );
}
