# Landing Design - CABAL Terminal

## Palette
- ink: #FAFAF9 (warm off-white — primary text on dark surfaces, high contrast against black)
- paper: #0A0A0A (near-black — the terminal surface, the void everything floats over)
- accent: #FF6B2B (electric orange — the CABAL signature, risk rings, primary CTA, live indicators)
- surface: #1C1917 (warm charcoal — card backgrounds, elevated panels, nested containers)
- rule: #2A2725 (dark border — subtle separation between terminal panels without visual noise)

## Typography
- display: Syne, weight 700, letter-spacing -0.02em, rationale — punk-geometric display face; its angular terminals and tight counters read as "terminal UI" without literal monospace. Paired with the neo-noir palette it looks like a Bloomberg terminal redesigned for gen-z.
- body: Space Grotesk, weight 400, leading 1.6, rationale — geometric grotesk that sits between humanist warmth and mechanical precision. Reads clean at 16px body text; its slightly squared 'o' and 'e' harmonize with Syne's angularity without competing.
- mono: Space Mono, weight 500, tabular-nums, rationale — for risk scores, R:R percentages, price figures, and terminal-style labels. The tabular-nums variant keeps numeric columns aligned in cards and tables.

## Motion vocabulary
- scroll behaviour: lenis — smooth scroll with momentum feels like dragging a cursor across a terminal; native scroll is too abrupt for the maximal motion intensity this product demands
- reveal style: stagger — each section's elements cascade in left-to-right like a terminal printing lines; the stagger delay (60-80ms per element) mimics data loading into a dashboard
- hero treatment: oversized typographic statement — the headline IS the hero, rendered at 5rem+ with a Subtle glitch/scan-line animation on first paint. A live risk ring SVG animates on the right side, cycling from green → amber → red. No stock photo behind the headline — the darkness IS the backdrop.

## Copywriting voice

- tone: confident — the product speaks like a trader who's already profitable and doesn't need to sell you on the tool
- perspective: second-person — addresses the trader directly ("You scan. You filter. You execute.")
- reference brands: TradingView, Nansen, Arkham Intelligence — terse labels, data-first framing, zero hedging
- hero pattern: claim + tension — "Every token looks like a winner until you check the contract." Leads with the pain the user already feels, then positions the product as the resolution.
- forbidden phrases:
  - "Welcome to CABAL Terminal"
  - "Unlock the power of"
  - "Empowering traders to"
  - "Our mission is to"
  - "Click here"
  - "Get started today"
  - "Revolutionary platform for"
  - "One-stop shop for"
- microcopy maxims:
  - Buttons name the outcome, never "Submit"
  - Risk labels use the band name (Green / Yellow / Brown / Red) — never vague adjectives
  - Empty states name what's missing then offer the action to fill it
  - Numeric values always carry units ($, %, days)

### Copywriting rules per surface

**Hero headline (h1):**
4-8 words. Leads with the outcome: structured risk intelligence. Uses domain-specific nouns (tokens, contracts, risk bands). Never a category statement like "The crypto intelligence platform."

**Subhead (dek):**
≤20 words. Names the audience (traders scanning Solana/Base) and the constraint (structured risk-rig reward, not vibes).

**CTAs:**
Primary: verb + object. "Scan my first token" / "Open the terminal". Secondary: contrast verb. "See it in action" → scrolls to the signature moment.

**Section headlines (h2):**
2-5 words. Declarative with full stop or continuing thought without. "Risk bands, decoded." / "Six scan modes" / "What the agent sees"

**Feature copy:**
Each feature = ONE claim line + ONE elaboration leading with the user's verb. No "Allows you to" constructions.

**Social proof / stats:**
No fabricated numbers. If no real material, omit entirely. Honesty over padding.

**FAQ:**
User-perspective questions: "Does it work on Base and Solana?" / "Can I turn the AI agent off?" / "What does the rug risk score actually measure?" Answers: 1-2 sentences ending with the action.

**Footer:**
One-line position restatement in confident voice. Version + copyright in mono, muted.

## Content density

Brutally minimal aesthetic — dark void, sharp typography, no decoration — but HIGH information density. Every section shows real product data: risk scores, R:R ratios, chain badges, liquidity figures. The landing is a preview of the dashboard, not a marketing brochure.

## Section inventory

- ARCHETYPE: terminal-cli — the entire page reads like a live terminal session. Section transitions use scan-line wipes. Data is presented as console output, not marketing cards.

- **Terminal hero** — purpose: establish the product identity as a live intelligence terminal, not a landing page. Headline: "Every token looks like a winner until you check the contract." Subhead names CABAL as the scanner. Primary CTA → /app ("Open the terminal"). Visual: oversized headline on void-black, an animated risk ring SVG on the right cycling through Green → Yellow → Brown → Red bands with numeric scores, and a faint dot-grid pattern at 15% opacity behind everything. Motion: headline types in on mount (TextGenerateEffect); risk ring draws and color-shifts over 2s. Kicker: none — the H1 leads.

- **Six scan modes** — purpose: show the product's range without a feature list. Renders the 6 modes (Solana Scalps, Base Scalps, Utility Swings, KOL Watchlist, Rug Filter, Mixed Scan) as terminal-command pills in a horizontal scroll. Each pill shows a one-line description on hover/focus. Motion: stagger-reveal left to right on scroll-in. Visual: monospace labels on dark surface panels with orange left-border accent.

- **Project card trio** — purpose: show the core UI artifact — what a scanned token looks like. Renders 3 mock project cards (varying risk bands: one Green, one Yellow, one Brown) with ticker, chain badge, score bar, risk ring, quick metrics (liquidity, MC, rug risk, holders), and R:R snapshot. This is the signature section — the risk ring on each card animates on scroll-in. Cards sit on `--design-surface` background with `--design-rule` borders. Motion: cards stagger-reveal with a 120ms delay; risk rings draw from 0° to their final arc.

- **Inside a project** — purpose: demonstrate the depth of the detail drawer without actually opening one. Shows a condensed version of the detail view: thesis paragraph, social/KOL bullets, security subcards (liquidity, holders, contract), R:R bars, and the AI agent commentary box. Layout: two-column on desktop (security left, R:R + agent right). Motion: scroll-triggered reveal, elements stagger in. Visual: terminal-green (#10B981) accent for the agent commentary box, orange for risk indicators.

- **AI agent, optional** — purpose: sell the optional AI layer as a differentiator without overselling. Short section: one headline ("Turn on the agent. Get the edge."), 3 bullet points showing what the agent adds (commentary, execution plans, risk bullets), and a mock toggle widget. Motion: the toggle animates ON when scrolled into view, revealing a sample commentary block. Visual: the commentary box uses the emerald accent against the dark surface.

- **Filters that cut noise** — purpose: show the scanning controls as a real interface element. Renders a horizontal bar with chain chips (Solana, Base), risk band selector, liquidity slider, time window pills, and the "Run Scan" button. This is interactive-looking but static on the landing — it previews the dashboard UX. Motion: elements reveal left-to-right like a terminal loading controls.

- **Terminal CTA** — purpose: final conversion moment. Headline: "Stop guessing. Start scanning." Two CTAs: primary ("Open the terminal" → /app), secondary ("See it in action" → scrolls to project card trio). Background: animated dot-grid pattern at 20% opacity with a subtle radial vignette. Motion: spotlight effect follows cursor (if not reduced-motion). Visual: the CTA button uses the orange accent; the section background is a slightly lighter shade than the page paper.

- **Footer** — purpose: brand close, legal, navigation. Tagline restatement in confident voice. Links: About, Privacy, Terms, Contact (all generated by orchestrator). Version number in mono, muted.

## Stock brief

The orchestrator fetches these from Pexels BEFORE the CODE call and provides STOCK_MANIFEST keyed by slot name.

- hero_bg: { type: "image", query: "dark trading terminal multiple monitors crypto charts night", aspect: "16/9", mood: "sharp, ambient glow" }
- proof_bg: { type: "image", query: "abstract neon data visualization network dark background", aspect: "21/9", mood: "electric, dense" }
- cta_bg: { type: "image", query: "dark cityscape neon lights reflections wet street night", aspect: "16/9", mood: "cinematic, moody" }

## CTA destination
- primary CTA → /app

## Locales
- default: en
- additional: []

## Dynamic landing?
- false
