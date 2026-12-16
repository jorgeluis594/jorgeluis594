<img src="assets/p100.png" width="100%" alt="P100 index. Jorge Luis Gonzalez Ccallo, full-stack engineer from Peru, open to full-time roles. I ship SaaS products end to end, built by my own AI-agent software factory. Index: 200 Yoyos, 300 the factory, 302 cost per feature, 400 Kogoz.">

**[Yoyos](#yoyos) · [The factory](#factory) · [Cost per feature](#cost) · [Kogoz](#kogoz) · [LinkedIn](https://www.linkedin.com/in/jorge-luis-gonzalez-ccallo/)**

<a name="yoyos"></a>
<img src="assets/p200.png" width="100%" alt="P200 Yoyos. Sales system for social sellers. Live.">

<a href="https://github.com/jorgeluis594/yoyos"><img src="assets/p201.png" width="100%" alt="P201 Orders: the Yoyos web app's sales list in the Kira Store demo store, with payment and delivery status per order."></a>

Small businesses in Peru sell on TikTok lives and Instagram, then close every sale by hand in WhatsApp. **[Yoyos](https://landing.yoyos.lat) turns that chat into an order**: the buyer sends a photo, Yoyos recognizes the product and builds the order, the buyer picks delivery and pays with Yape or Plin on a checkout link, and the seller prints shipping labels and issues the SUNAT invoice. Web app and Android app.

I built it alone — 3,700+ commits since September 2026 — and I also run its content, marketing and sales:

- **Photo → product:** QR labels, then visual search over product-photo embeddings (pgvector) and a vision model with confidence thresholds, measured with an eval suite.
- **Chat → order:** an LLM reader applies every WhatsApp message to the chat's open order, designed for zero silent wrong changes.
- **WhatsApp on the phone:** a Go library on whatsmeow bound into the Expo app with gomobile.
- **Automatic payment confirmation:** a native Android module reads Yape and Plin notifications and matches them to orders.
- **Multi-tenant:** PostgreSQL row-level security through Prisma, jobs on pg-boss, and an MCP server with OAuth for ChatGPT and Claude.

<a name="factory"></a>
<img src="assets/p300.png" width="100%" alt="P300 Factory. Agents write the code; I validate it.">

Yoyos is written by a software factory of AI coding agents that I designed, so my time goes to the product and to selling it. Every step has an author and a separate reviewer; here is how I keep the agents from shipping mistakes:

- **System-level validation.** A coordinator that never codes checks every output before the flow continues: a change map of what changes and what stays the same, consistency with the shared project memory and docs, completeness against the task, then a verdict. Anything unclear goes back to its author.
- **Review where the risk is.** Money, concurrency, permissions, migrations and integrations get a dedicated code reviewer that returns a fix plan per blocker; contained work goes through one agent and the final verification.
- **Checks, not reports.** CI, integration and E2E tests decide, and I confirm the agents' decisions before merging.

<img src="assets/p301.png" width="100%" alt="P301 How a task becomes a PR: a Todoist task goes to a coordinator in Orca. Stages, each with author and reviewer: product writer and product reviewer; architect and design reviewer; for each task in parallel worktrees, implementer and code reviewer; for the branch, fix workers and verifier (CI, E2E, screenshots); for the final PR, CI fixer and GitHub CI. All green, then I confirm and merge. A rejection goes back to the same author; three rounds escalate to me; agents share happy-memory.">

<a name="cost"></a>
<img src="assets/p302.png" width="100%" alt="P302 Cost per feature, measured: median feature from $50-90 to $40; reviewers per feature from $27 to $13; second review round from $4.2 to $0.7; coordinator context from 213K to 103K tokens; implementer context per step from 48K to 29K tokens. Formula: cost per feature = tasks × sessions × steps × tokens per step × price per token.">

I measure the factory in money per feature, role by role, and cut what the numbers show. **[How I cut the cost of my software factory →](https://www.linkedin.com/pulse/c%C3%B3mo-baj%C3%A9-el-costo-de-mi-software-factory-jorge-luis-gonzalez-ccallo-of2uf/)**

<a name="kogoz"></a>
<img src="assets/p400.png" width="100%" alt="P400 Kogoz. POS and electronic invoicing, live.">

**[Lorito Killer](https://github.com/jorgeluis594/lorito-killer)**, in production as [Kogoz](https://kogoz.net): point of sale and electronic invoicing for retail and restaurants, with cash shifts, tables and kitchen stations, split payments and receipt printing. `Next.js` `PostgreSQL` `Prisma` `Redis`

**Also:** [happy-memory](https://github.com/jorgeluis594/happy-memory), the shared memory of the factory's agents (Go) · [Happy Machine](https://github.com/jorgeluis594/happy-machine), an experiment in deterministic agent workflows · [rrss-image](https://github.com/jorgeluis594/rrss-image), the agent skills I use for Yoyos's marketing.

**Stack:** TypeScript · React · React Router · Next.js · Node.js · Expo / React Native · Go · PostgreSQL · Prisma · Redis · Docker
