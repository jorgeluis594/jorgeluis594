# Jorge Luis Gonzalez Ccallo

Full-stack engineer from Peru. I ship SaaS products end to end with an AI-agent software factory I built. **Open to full-time roles.**

[LinkedIn](https://www.linkedin.com/in/jorge-luis-gonzalez-ccallo/) · [Yoyos](https://landing.yoyos.lat) · [AnimoVet](https://animovet.com) · [Kogoz](https://kogoz.net)

## Yoyos — WhatsApp chats become orders

<img src="assets/yoyos-orders.png" alt="Yoyos web app: the sales list of the Kira Store demo store, with payment and delivery status per order" width="100%">

Sales system for Peruvian businesses that sell on TikTok and Instagram: the buyer sends a photo, Yoyos builds the order, confirms the payment and prints the shipping label. **Built alone, live in production.** [Repo](https://github.com/jorgeluis594/yoyos)

<details>
<summary><b>How it works</b></summary>
<br>

| Part | How |
|---|---|
| **Photo → product** | QR labels, then pgvector visual search and a vision model, measured with evals |
| **Chat → order** | An LLM reader applies each WhatsApp message to the open order |
| **WhatsApp** | Go library on whatsmeow, bound into the Expo app with gomobile |
| **Payments** | Native Android module matches Yape and Plin notifications to orders |
| **Multi-tenant** | PostgreSQL row-level security, pg-boss jobs, MCP server with OAuth |

`TypeScript` `React Router` `Expo` `Go` `PostgreSQL` `Prisma`
</details>

## The factory that builds it

AI agents write the code; every step has an author and a separate reviewer, and I merge only when all checks are green.

```mermaid
flowchart LR
    T[Task] --> C[Coordinator<br/>validates every output]
    C --> P[Product<br/>writer ⇄ reviewer]
    P --> A[Design<br/>architect ⇄ reviewer]
    A --> I[Each task<br/>coder ⇄ code review]
    I --> V[Verifier<br/>CI · E2E · screenshots]
    V --> M[I merge]
```

| Cost per feature | Before | After |
|---|---:|---:|
| Median feature | $50–90 | **$40** |
| Reviewers per feature | $27 | **$13** |
| Second review round | $4.2 | **$0.7** |

<details>
<summary><b>How I validate and measure it</b></summary>
<br>

- **System-level checks.** The coordinator never codes. Before the flow continues it checks each output: what changes and what stays the same, consistency with the shared [project memory](https://github.com/jorgeluis594/happy-memory), completeness. A rejection goes back to the same author; three rounds escalate to me.
- **Review where the risk is.** Money, concurrency, permissions and migrations get a dedicated code reviewer (Opus); implementers run on Sonnet in parallel worktrees.
- **Cost model.** `tasks × sessions × steps × tokens per step × price per token`, measured per role. Coordinator context went from 213K to 103K tokens. [Full write-up (Spanish)](https://www.linkedin.com/pulse/c%C3%B3mo-baj%C3%A9-el-costo-de-mi-software-factory-jorge-luis-gonzalez-ccallo-of2uf/)
</details>

## More

- **[AnimoVet](https://animovet.com)** — practice management for veterinary clinics, built for the agentic era: clinical records, front desk, follow-ups and inventory, live · [app](https://app.animovet.com)
- **[Kogoz](https://kogoz.net)** — point of sale and e-invoicing for retail and restaurants, live · [repo](https://github.com/jorgeluis594/lorito-killer)
- **[happy-memory](https://github.com/jorgeluis594/happy-memory)** — shared memory for the factory's agents · Go
- **[rrss-image](https://github.com/jorgeluis594/rrss-image)** — plugin that creates social-media content (product images and short videos); I use it for Yoyos
- **[Happy Machine](https://github.com/jorgeluis594/happy-machine)** — experiment in deterministic agent workflows
