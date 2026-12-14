# Ha-Meem OS — Enterprise Command Center

The chairman's view of Ha-Meem OS: a calm morning briefing over the whole manufacturing network.

<!-- TODO: add docs/screenshot.png (1440x900) -->

> **Demo · simulated data.** Figures, names, orders and events in this app are simulated. Brand names are illustrative and are not client data.

## Design notes

- Briefing-first home: the few decisions that need the executive, with everything else marked as handled.
- Enterprise twin of the manufacturing network, grouped by zone, with healthy / watch / critical states.
- AI predictions written as cause → confidence → recommended action → business impact, with Approve / Decline / Ask why.
- Shipping and export exposure surfaced alongside production, finance, security and compliance health.

## Stack

TanStack Start (React, SSR) · TypeScript · Tailwind CSS · Radix UI · Recharts. Deploys to Vercel through Nitro.

## Run locally

```bash
bun install
bun run dev      # development server
bun run build    # production build to .vercel/output
```

## Structure

- `src/routes/`: ai-intelligence, buyers, compliance, factories, index, orders, production, reports, security, settings, shipping
- `src/components/`: UI and views
- `src/server.ts`: SSR entry with error handling

---

Built by **Tanvir Tabassum** · [TDI (The Data Island)](https://www.thedataisland.com/) · [tanvir.cc](https://tanvir.cc)
All rights reserved.
