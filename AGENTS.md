# AGENTS.md — EoS Build Contract

You are working on **EoS**, a cinematic Web3 observation product for vibe/vibe testnet on Robinhood Chain testnet (chain `46630`).

Read before changing code:

1. `docs/MASTER_BLUEPRINT.md`
2. `docs/DESIGN_SYSTEM.md`
3. `docs/TECH_ARCHITECTURE.md`
4. `apps/web/AGENTS.md`: Next.js 16 has breaking changes. Read `apps/web/node_modules/next/dist/docs/` before using a framework API.

## Where things live

| Concern | Location |
| --- | --- |
| Chain ID, RPC, explorer (single source) | `apps/web/src/lib/chain/` |
| Env validation | `apps/web/src/lib/env/public.ts`, `server.ts` (server-only) |
| Registry address and ABI | `packages/contracts/deployments/46630.json`, `packages/contracts/generated/` via `src/lib/contracts/eos-registry.ts` |
| Observe pipeline (server) | `apps/web/src/server/observe/` |
| Signal rules (pure, shared) | `apps/web/src/features/observe/signals/` |
| Eye state metaphor | `apps/web/src/lib/eye/eye-state.ts` |
| GSAP registration (only place) | `apps/web/src/lib/motion/gsap.ts` |
| Scroll reveals | `data-reveal="heading|panel|signal|fade"` handled by `components/motion/motion-controller.tsx` |

## Non-negotiables

- EoS is dark fantasy, an obsidian intelligence console, an original living Eye motif and a real on-chain product. It is **not** a generic purple Web3 page, a component showcase, a meme page or a fake dashboard.
- Never display fixture or demo data as live. Every metric carries a source tag (`RPC`, `Explorer`, `Sample`).
- Signals use evidence-oriented language. Never call something "malicious".
- Server Components by default, with narrow `"use client"`. WebGL stays behind `next/dynamic` with `ssr: false`.
- No secrets in the client. Zod at every external boundary. No uncontrolled proxy endpoints.
- Colours come from tokens in `globals.css` only: void, obsidian, ash, iron, smoke, bone, ember, inferno, molten, blood. Accent is rare.
- Before any write transaction, show the action, network, contract, parameters and effect. Always show the tx state and the hash.
- Do not copy Lord of the Rings film art, logos, quotes or typefaces.

## Definition of done

UI work needs loading, empty, error, responsive, keyboard and reduced-motion states.
Chain work needs wrong-network, wallet-rejected, RPC-failure, receipt-state and explorer-link handling.

Before marking work complete:

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build
pnpm test:e2e          # when routes or behaviour changed
pnpm contracts:test    # when contracts changed
```

Commit style: `feat(observe): …`, `fix(webgl): …`, `chore(deps): …`.
