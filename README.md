<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <img src="assets/banner-light.svg" alt="Jorge Luis Gonzalez Ccallo — Full-stack engineer, open to full-time roles" width="100%">
</picture>

I build SaaS products end to end, from product definition to production, and the AI agent tooling that lets me ship them as a one-person team. Freelancing today, **looking for a full-time role**.

[LinkedIn](https://www.linkedin.com/in/jorge-luis-gonzalez-ccallo/)

## Yoyos · [yoyos.lat](https://landing.yoyos.lat) · live in production

<img src="assets/yoyos-hero.png" width="380" align="right" alt="A buyer's WhatsApp photo turned into order #1004 in Yoyos">

Small businesses in Peru sell on TikTok lives and Instagram, then close every sale by hand in WhatsApp. **Yoyos turns that chat into an order**: the buyer sends a photo, Yoyos recognizes the product and builds the order, the buyer picks home delivery, a Shalom or Olva agency or store pickup on a checkout link and pays with Yape or Plin, and the seller prints the shipping labels and issues the SUNAT invoice. Web app and Android app.

I built it alone — 3,700+ commits since September 2026:

- **Photo → product.** QR labels first, then visual search over product-photo embeddings in PostgreSQL (pgvector) and a vision model that picks among the nearest candidates with confidence thresholds. Measured with an eval suite.
- **Chat → order.** An LLM reader applies every WhatsApp message to the chat's open order (add, change, remove items), designed for zero silent wrong changes.
- **WhatsApp on the phone.** A Go library on whatsmeow bound into the Expo app with gomobile: a durable, ordered message stream acknowledged only after it is stored.
- **Automatic payment confirmation.** A native Android module reads Yape and Plin notifications and matches them to orders by amount and buyer name.
- **Multi-tenant by design.** Company isolation with PostgreSQL row-level security through Prisma, durable background jobs on pg-boss, and an MCP server with OAuth so owners can ask ChatGPT or Claude about their store.

`TypeScript` `React Router` `Express` `Expo / React Native` `Go` `PostgreSQL + pgvector` `Prisma` `pg-boss` `OpenAI`

<br clear="right">

<p>
  <img src="assets/yoyos-catalog.png" width="32%" alt="Public catalog of a store">
  <img src="assets/yoyos-checkout.png" width="32%" alt="Buyer checkout with delivery zones">
  <img src="assets/yoyos-labels.png" width="32%" alt="Printing shipping labels">
</p>

## The software factory behind Yoyos

Yoyos is built by a software factory of AI coding agents that I designed. Each task goes from product definition and technical design to implementation, an independent code review and a green pull request, with the CI checks as the gate and a shared project memory between agents. I define the product and review the decisions; the factory writes the code. That leaves me time to run the content, marketing and sales of Yoyos.

Its building blocks are open source:

- **[Happy Machine](https://github.com/jorgeluis594/happy-machine)** — deterministic orchestration for nondeterministic agents: durable workflows in YAML and Markdown, run as an explicit state graph where every task gets a fresh, isolated agent. `TypeScript`
- **[happy-memory](https://github.com/jorgeluis594/happy-memory)** — a local, deterministic memory store for agents working in Git repositories: typed, versioned facts and decisions behind a CLI with stable JSON contracts. `Go` `SQLite`
- **[rrss-image](https://github.com/jorgeluis594/rrss-image)** — agent skills that define a brand's visual identity and produce product ads and short vertical videos; I use them for the marketing of Yoyos. `Remotion`

## Kogoz · [kogoz.net](https://kogoz.net) · live in production

**[Lorito Killer](https://github.com/jorgeluis594/lorito-killer)** — point of sale and electronic invoicing for retail and restaurants: cash shifts, tables and kitchen stations, split payments, receipt printing and background jobs.
`Next.js` `TypeScript` `PostgreSQL` `Prisma` `Redis / BullMQ`

## Stack

<img src="assets/stack.svg" alt="TypeScript, React, Next.js, Node.js, Express, PostgreSQL, Prisma, Redis, Go, Docker, Tailwind" height="40">
