---
version: alpha
name: CABAL Terminal
description: "AI-augmented token intelligence dashboard for Solana & Base — rank projects by risk, R:R, and execution readiness."
colors:
  primary: "#0A0A0A"
  secondary: "#A1A1AA"
  tertiary: "#10B981"
  neutral: "#1C1917"
  ink: "#FAFAF9"
typography:
  h1:
    fontFamily: Syne
    fontSize: 3rem
    fontWeight: 700
  h2:
    fontFamily: Syne
    fontSize: 2rem
    fontWeight: 700
  h3:
    fontFamily: Syne
    fontSize: 1.5rem
    fontWeight: 600
  body-md:
    fontFamily: Space Grotesk
    fontSize: 1rem
    fontWeight: 400
  body-sm:
    fontFamily: Space Grotesk
    fontSize: 0.875rem
    fontWeight: 400
  label-caps:
    fontFamily: Space Mono
    fontSize: 0.75rem
    fontWeight: 500
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
---

## Overview

CABAL Terminal - AI-augmented token intelligence dashboard for Solana & Base — rank projects by risk, R:R, and execution readiness.. Aesthetic: **neo-noir** (palette variant: **black-emerald**). Typography pairing: **display-future** (punk-geometric display - indie web, hyperpop, gen-z). Mood: sharp, commanding, honed. Signature: A glowing orange risk ring animates around the project card score as it loads — the ring color shifts from green to red in real time based on risk band, making every card feel like a live terminal readout..

Per-project axes: shape language **irregular** · motion intensity **maximal** · voice tone **confident**. Voice references named by planner: TradingView, Nansen, Arkham Intelligence.

## Colors

- **Primary (#0A0A0A):** Core ink - headlines, hard borders, primary CTAs.
- **Secondary (#A1A1AA):** Slate - borders, captions, metadata.
- **Tertiary (#10B981):** Accent - the SOLE driver for interaction. Use for the primary CTA, the streak counter, the signature element. Do not overuse.
- **Neutral (#1C1917):** Surface foundation - page background, card surface in light mode.
- **Ink (#FAFAF9):** Text on neutral surface.

All text-on-surface pairs MUST pass WCAG AA (≥4.5:1 body, ≥3:1 large). Use the paired token set defined in globals.css for guaranteed contrast in both light and dark modes.

## Typography

- **Syne** for display (h1-h3). punk-geometric display - indie web, hyperpop, gen-z
- **Space Grotesk** for body. Readable at 16-18px with 1.5-1.7 line-height.
- **Space Mono** for numerals, code, tags. Use `font-variant-numeric: tabular-nums` on streak counters.

## Layout - compact

Content container: **1040px** max width - use `max-w-[var(--design-container)]`, NOT a hardcoded `max-w-[1200px]` / `max-w-7xl`. Section vertical rhythm: use `py-[var(--design-section-y)]` (it carries a responsive clamp tuned for this density), NOT a hardcoded `py-24 lg:py-32`. These tokens vary per project ON PURPOSE - copying a fixed width/padding is what makes every generated site feel the same. 8-point spacing scale (4, 8, 16, 24, 32, 48, 64). This product wants a tighter, information-dense rhythm - less air between sections. Never pad cards below 16px; full-bleed is fine for the hero.

EVERY page and route - the landing (`app/page.tsx`) AND every other route (`app/app/page.tsx`, `app/<section>/page.tsx`, contact/privacy/terms, dashboards) - MUST constrain its top-level content. The single most common defect: a non-landing page whose root is `<div className="space-y-16">` with no width cap, so on a wide screen the content runs edge-to-edge with zero horizontal padding. Wrap the content of every page in `<div className="mx-auto max-w-[var(--design-container)] px-6">` (or `<section>` with the same classes per band). A `max-w-xl` on a single inner paragraph is NOT a page container - the OUTER content wrapper is what carries `mx-auto max-w-[var(--design-container)]`. When a section needs a full-width tinted/image background, put the background on an OUTER full-width element and the constrained container INSIDE it - never drop the container to get a full-width background.

Links must resolve: only `href` to a route you actually create (a real `page.tsx`) or an in-page anchor (`#section`). Do NOT link to assets you never generate (e.g. a `/resume.pdf` "Download" button when no PDF exists) or to auth routes (`/login`, `/signup`) on a site with no auth system - those 404. If you want a download/auth CTA but have no real target, omit the CTA.

Type scale: **1.250 major-third** - h1 3rem, h2 2rem, h3 1.5rem. Eyebrow / kicker treatment for this project: no eyebrow - lead straight with the H1, skip the kicker label entirely.

## Shape language - irregular

- **Radius vocabulary:** varies.
- **Chips / pills:** asymmetric / clip-path.
- **Cards / panels:** card tilted -0.5° to 1° · panel irregular clip-path or torn-paper edges.
- **Notes:** Asymmetric radii (e.g. 24px 4px 32px 8px). Hand-cut feel. Occasional 0.5-1° rotation on cards. Clip-path on hero or signature surface for a torn / cut feel. Use sparingly - irregular ≠ chaotic.

The scaffold's `--radius` token is set to **0.625rem** for this run to match the **irregular** shape language, so `rounded-sm` / `rounded-md` / `rounded-lg` / `rounded-xl` utilities already resolve to it. Use those utilities; do NOT hardcode `rounded-[12px]` or `rounded-2xl` (that overrides the per-run radius and flattens the shape personality).

## Motion intensity - maximal

- **Duration:** 420-1200ms
- **Easing:** spring + custom
- **Animated properties:** everything - scroll-linked sequences, magnet hover, masked reveals, kinetic type
- **Notes:** Orchestrated. Scroll-linked sequences (3+ layered transforms). Magnetic CTA. Animated SVG signature. Hero MUST have an animation worth screenshotting. The whole page is the signature moment.

Always pair with `@media (prefers-reduced-motion: reduce)` overrides that drop transforms to identity. Use Framer Motion's `useReducedMotion()` for any scroll-linked sequence.

## Voice - confident

- **Hero headline:** Claim-led, 6-10 words. Promise an outcome.
- **Subhead / dek:** Who it's for + what changes. ≤25 words.
- **Primary CTA:** Verb + object. "Start free". "Get the dashboard".
- **Microcopy (placeholders, labels, empty states):** Direct, no hedging. "Done" not "Successfully completed".
- **Bad smells (avoid):** Mission statements. Adjective stacks. "We're on a mission to...".
- **Reference brands:** Stripe, Linear, Vercel - claim, evidence, CTA in that order. · Planner adds: TradingView, Nansen, Arkham Intelligence

Apply this voice consistently across the landing page AND the in-app empty states, error messages, success toasts, and onboarding microcopy. Voice ladder: lead with the strongest claim that's true; reduce hedging language by 80%; cut "we" sentences unless the voice is explicitly warm.

## Components

`button-primary` uses `#0A0A0A` background with `#1C1917` text in light mode; flips in dark mode. `button-tertiary` uses `#10B981` background - reserved for THE primary CTA on a page (max one per surface).

## Do's and Don'ts

**Do:**
- Reach for the paired token set in globals.css (bg-X + text-X-foreground) for AA contrast automatically.
- Use `#10B981` accent sparingly - one surface element, not three.
- Pair the display font with measured spacing; let typography do the heavy lifting.
- Hold the line on the voice tone - copy is part of the design system, not decoration.

**Don't:**
- Hard-code hex values in className (breaks dark mode).
- Mix more than one accent color.
- Skip the paired foreground token (`bg-primary` without `text-primary-foreground` = invisible text in one mode).
- Animate beyond the stated motion intensity ceiling.
