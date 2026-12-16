# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

GitHub profile README: GitHub-flavored Markdown with a sanitized HTML subset (img, picture, a, p, table, br, align/width attributes). No CSS, no scripts. Visual structure comes from GitHub's native markdown (headings, tables, lists, Mermaid diagrams), which follows the visitor's light or dark theme.

## Users

Hiring managers, tech recruiters and engineering leads who open github.com/jorgeluis594 from a CV, LinkedIn or a job application, usually on a laptop, skimming for under a minute to decide whether to interview. Secondary: engineers who dig into the repos.

## Product Purpose

The profile is Jorge Luis Gonzalez Ccallo's portfolio while he looks for a full-time role (freelancing today, previously at Bootic). Success: a visitor understands in seconds that he ships real products end to end alone, and that he designed and measured an AI software factory that builds them; then opens Yoyos, the factory, or LinkedIn.

## Positioning

A solo founder-engineer who has a SaaS in production (Yoyos) built by his own AI-agent software factory, which he validates and measures in money per feature, freeing his time for the product's content, marketing and sales.

## Operating Context

- Yoyos (github.com/jorgeluis594/yoyos, landing.yoyos.lat): sales system for Peruvian businesses selling on TikTok/Instagram and closing on WhatsApp. Web app + Android. Built alone, 3,700+ commits since 2026-09-19. Technical highlights: photo→product (QR, pgvector embeddings + vision model, eval suite), chat→order LLM reader, Go WhatsApp library via gomobile, Yape/Plin notification reader, PostgreSQL RLS multi-tenancy, pg-boss, MCP server with OAuth, SUNAT e-invoicing.
- Software factory: Todoist task → coordinator agent in Orca (does not code: dispatches, validates every output at system level, merges) → product writer ↔ product reviewer → architecture writer ↔ design reviewer → per task in parallel waves, implementer (Sonnet, one worktree per task) ↔ code reviewer (Opus, fix plan per blocker) → fix workers ↔ final verifier (criteria, CI, E2E, screenshots) → CI fixer ↔ GitHub CI green → founder confirms decisions and merges. Every step has author and reviewer; a rejection returns to the same author; three rounds without approval escalate to the founder. happy-memory keeps project memory between agents. Happy Machine is NOT part of it.
- Cost measurement (LinkedIn article "Cómo bajé el costo de mi software factory", 2026-12-16): CF = tasks × sessions/task × steps/session × tokens/step × price/token. Median feature $50–90 → ~$40; reviewers per feature $27 → $13; second review round $4.2 → $0.7; coordinator context 213k → 103k tokens; implementer context/step 48k → 29k. Started from ~$3,100 per 15 days at API prices.
- Lorito Killer: POS + e-invoicing for retail and restaurants, in production as Kogoz (kogoz.net).
- happy-memory (Go), Happy Machine (TS, separate experiment), rrss-image (marketing skills).

## Capabilities and Constraints

No price for Yoyos. Exclude backend-challenge and tm-dev-challenge (technical challenges). English copy. Contact: LinkedIn https://www.linkedin.com/in/jorge-luis-gonzalez-ccallo/. Yoyos imagery must be the web app (founder preference), demo store Kira Store data is fine to publish. Never claim anything not true.

## Brand Commitments

Native GitHub style (2026-12-16): the founder rejected image plates mixed with markdown text (a teletext redesign) because images and GitHub text side by side look inconsistent. Use GitHub's own headings, tables, lists and Mermaid; images only for real product screens.

Founder rejected: the previous generic banner (dark card, concentric circles, `</>` glyph) and a mobile marketing mockup as the Yoyos image. Wants images that truly represent the work, and asks when unsure what represents best.

## Evidence on Hand

- Web captures of the demo store (app.yoyos.lat, Kira Store): orders list (chosen as main), order detail, products, AI assistants, social publications, delivery settings.
- Factory flow diagram: ~/yoyos-landing-capturas/articulo-linkedin/diagrama-como-funciona-hoy.png (Spanish).
- LinkedIn article cover art: ~/yoyos-landing-capturas/linkedin-coste/portada*.png.

## Product Principles

1. Proof over claims: real screens, real numbers, real flow.
2. Two stories, one person: the product he sells and the factory that builds it.
3. Skimmable in under a minute; depth one click away.
