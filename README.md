# Jorge Luis Gonzalez Ccallo

Full-stack engineer from Peru. I build SaaS products end to end, from product definition to production, with an AI-agent software factory I designed and measure. Freelancing today, **open to full-time roles**.

[LinkedIn](https://www.linkedin.com/in/jorge-luis-gonzalez-ccallo/) · [Yoyos](#yoyos) · [The software factory](#the-software-factory-behind-yoyos) · [Kogoz](#kogoz)

## Yoyos

**Sales system for businesses that sell on social media** · [yoyos.lat](https://landing.yoyos.lat) · [repo](https://github.com/jorgeluis594/yoyos) · live in production

<img src="assets/yoyos-orders.png" alt="Yoyos web app: the sales list of the Kira Store demo store, with payment and delivery status per order" width="100%">

Small businesses in Peru sell on TikTok lives and Instagram, then close every sale by hand in WhatsApp. **Yoyos turns that chat into an order**: the buyer sends a photo, Yoyos recognizes the product and builds the order, the buyer picks delivery and pays with Yape or Plin on a checkout link, and the seller prints shipping labels and issues the SUNAT invoice. Web app and Android app.

I built it alone — 3,700+ commits since September 2026 — and I also run its content, marketing and sales.

| | How it works |
|---|---|
| **Photo → product** | QR labels, then visual search over product-photo embeddings (pgvector) and a vision model with confidence thresholds, measured with an eval suite |
| **Chat → order** | An LLM reader applies every WhatsApp message to the chat's open order, designed for zero silent wrong changes |
| **WhatsApp on the phone** | A Go library on whatsmeow bound into the Expo app with gomobile |
| **Payment confirmation** | A native Android module reads Yape and Plin notifications and matches them to orders |
| **Multi-tenant** | PostgreSQL row-level security through Prisma, jobs on pg-boss, an MCP server with OAuth for ChatGPT and Claude |

`TypeScript` `React Router` `Express` `Expo / React Native` `Go` `PostgreSQL + pgvector` `Prisma` `pg-boss`

## The software factory behind Yoyos

Yoyos is written by a software factory of AI coding agents that I designed, so my time goes to the product and to selling it. Every step has an author and a separate reviewer, and a rejection goes back to the same author.

```mermaid
flowchart TD
    task["Todoist task"] --> coord["Coordinator in Orca<br/>never codes: dispatches, validates every output, merges"]
    coord --> s1
    subgraph s1 ["1 · Product"]
        pw["Product writer · Opus"] <--> prv["Product reviewer · Opus"]
    end
    s1 --> s2
    subgraph s2 ["2 · Architecture"]
        aw["Architect · Opus"] <--> dr["Design reviewer · Opus"]
    end
    s2 --> s3
    subgraph s3 ["3 · Each task, in parallel worktrees"]
        im["Implementer · Sonnet"] <--> cr["Code reviewer · Opus"]
    end
    s3 --> s4
    subgraph s4 ["4 · Whole branch"]
        fw["Fix workers · Sonnet"] <--> ver["Final verifier<br/>CI, E2E, screenshots"]
    end
    s4 --> s5
    subgraph s5 ["5 · Final pull request"]
        cf["CI fixer · Sonnet"] <--> ci["GitHub CI"]
    end
    s5 -->|all checks green| me["I confirm the decisions and merge"]
    coord -.->|3 rounds without approval| me
```

How I keep the agents from shipping mistakes:

- **System-level validation.** The coordinator checks every output before the flow continues: a change map of what changes and what stays the same, consistency with the shared project memory ([happy-memory](https://github.com/jorgeluis594/happy-memory)) and docs, completeness against the task, then a verdict.
- **Review where the risk is.** Money, concurrency, permissions, migrations and integrations get a dedicated code reviewer that returns a fix plan per blocker; contained work goes through one agent and the final verification.
- **Checks, not reports.** CI, integration and E2E tests decide, and I confirm the agents' decisions before merging.

### Cost per feature, measured

I price every feature as `tasks × sessions per task × steps per session × tokens per step × price per token`, measure it role by role, and cut what the numbers show.

| | Before | After |
|---|---:|---:|
| Median feature | $50–90 | **$40** |
| Reviewers per feature | $27 | **$13** |
| Second review round | $4.2 | **$0.7** |
| Coordinator context | 213K tokens | **103K tokens** |
| Implementer context per step | 48K tokens | **29K tokens** |

Full write-up: [How I cut the cost of my software factory](https://www.linkedin.com/pulse/c%C3%B3mo-baj%C3%A9-el-costo-de-mi-software-factory-jorge-luis-gonzalez-ccallo-of2uf/) (Spanish).

## Kogoz

**[Lorito Killer](https://github.com/jorgeluis594/lorito-killer)**, in production as [Kogoz](https://kogoz.net): point of sale and electronic invoicing for retail and restaurants, with cash shifts, tables and kitchen stations, split payments and receipt printing.

`Next.js` `TypeScript` `PostgreSQL` `Prisma` `Redis`

## Also

- [happy-memory](https://github.com/jorgeluis594/happy-memory) — the shared memory of the factory's agents. `Go`
- [Happy Machine](https://github.com/jorgeluis594/happy-machine) — an experiment in deterministic agent workflows. `TypeScript`
- [rrss-image](https://github.com/jorgeluis594/rrss-image) — the agent skills I use for Yoyos's marketing.

**Stack:** TypeScript · React · React Router · Next.js · Node.js · Expo / React Native · Go · PostgreSQL · Prisma · Redis · Docker
