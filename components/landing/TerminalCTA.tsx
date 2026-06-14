"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { BlurFade } from "@/components/registry/magicui/blur-fade";
import { ShimmerButton } from "@/components/registry/magicui/shimmer-button";
import { DotPattern } from "@/components/registry/magicui/dot-pattern";

export default function TerminalCTA() {
  const router = useRouter();

  return (
    <section className="relative isolate overflow-hidden border-b border-[color:var(--design-rule)]">
      {/* Photo backdrop */}
      <Image
        src="/landing/cta_bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      {/* Dark scrim */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-black/80"
      />
      {/* Dot pattern */}
      <DotPattern
        aria-hidden
        className="pointer-events-none absolute inset-0 text-white opacity-[0.06] [mask-image:radial-gradient(ellipse_at_center,white,transparent_65%)]"
        width={22}
        height={22}
        cx={1}
        cy={1}
        cr={0.5}
      />

      <div className="relative z-10 mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <BlurFade inView inViewMargin="-10%">
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-[color:var(--cabal-accent)]">
              &gt; ready_
            </span>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[0.95] tracking-[-0.02em] text-white">
              Stop guessing.
              <br />
              Start scanning.
            </h2>
            <p className="mt-5 text-base leading-7 text-white/55">
              Open the terminal. Pick a mode. See ranked tokens with structured
              risk and R:R in seconds.
            </p>
          </BlurFade>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <ShimmerButton
              shimmerColor="#FF6B2B"
              background="rgba(255, 107, 43, 1)"
              borderRadius="8px"
              shimmerDuration="3s"
              className="px-8 py-4 text-sm font-semibold tracking-wide"
              onClick={() => router.push("/app")}
            >
              Open the terminal
            </ShimmerButton>
            <a
              href="#project-cards"
              className="inline-flex items-center gap-2 border border-white/15 px-5 py-3 text-sm font-medium text-white/60 transition-colors hover:border-white/30 hover:text-white"
              style={{ borderRadius: "var(--radius)" }}
            >
              Review the cards
              <span className="font-mono text-xs text-white/30">↑</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
