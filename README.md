# SPARK 2.0 — Official Website

**SPARK 2.0** — *The AI that ignites itself.*  
Developed by **Haani Faad** at **Zohin-X**.

This repository contains the official Next.js product website for the SPARK 2.0 personal AI agent ecosystem.

## Status
All 10 required routes, the near-black + electric orange design system (`Inter` + `JetBrains Mono` with `tabular-nums` and WCAG AA muted text contrast `#8c8c99`), Framer Motion animation primitives (cursor-following `MagneticButton` and 3D-tilt `SpotlightCard` with `prefers-reduced-motion` guards), interactive Three.js `IgnitionField`, shared header/footer navigation with `Cmd/Ctrl+K` instant site search (`SearchModal`) and `Escape` dismissal, OS-aware recommended download card (`RecommendedDownload`) on `/download`, SEO metadata (`robots.ts`, `sitemap.ts`), release data layer, custom static linter (`scripts/lint.mjs`), and live HTTP smoke test suite (`tests/smoke.test.mjs`) are in place.

## Stack
- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion
- Three.js (ambient WebGL particle field with `prefers-reduced-motion` guard)
- Lucide Icons

## Routes
`/` · `/about` · `/personal-ai-agent` · `/capabilities` · `/use-cases` · `/download` · `/releases` · `/docs` · `/security` · `/integrations`

## Local Development
```bash
bun install
bun run dev
```

## Verification
```bash
bun run lint       # runs scripts/lint.mjs (route links, assets, target="_blank", unsafe patterns)
bun run typecheck  # tsc --noEmit
bun run build      # Next.js production build
bun run test       # node --test tests/*.test.mjs (HTTP 200, titles, robots, sitemap, brand assets)
```

## Upstream Attribution
SPARK 2.0 is built on the OpenBot open-source foundation (Synthetify Labs sp. z o.o.). See [Spark2.0](https://github.com/haanifaad/Spark2.0) for full licensing and attribution notices.
