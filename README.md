# SPARK 2.0 — Official Website

**SPARK 2.0** — *The AI that ignites itself.*  
Developed by **Haani Faad** at **Zohin-X**.

This repository contains the official Next.js product website for the SPARK 2.0 personal AI agent ecosystem.

## Status
**Task 01: Architecture and Foundation** — complete.  
All 10 required routes, the near-black + electric orange design system, Framer Motion animation primitives, interactive Three.js `IgnitionField`, shared header/footer navigation, SEO metadata (`robots.ts`, `sitemap.ts`), and verified `v2.0.0` release data layer are in place.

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
bun run typecheck
bun run build
```

## Upstream Attribution
SPARK 2.0 is built on the OpenBot open-source foundation (Synthetify Labs sp. z o.o.). See [Spark2.0](https://github.com/haanifaad/Spark2.0) for full licensing and attribution notices.
