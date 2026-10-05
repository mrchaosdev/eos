# EoS — The Eye Sees the Chain

**EoS is an immersive on-chain observation interface built for Robinhood Chain testnet.** Enter a wallet or contract, trace its activity, surface evidence-backed signals, keep targets under watch, and record observations on-chain, all through an interface built around a living Eye.

- **Category:** Vibecoded / Product (vibe/vibe testnet)
- **Network:** Robinhood Chain testnet (chain ID `46630`)
- **Status:** working MVP. Every number shown is read live from the chain or the explorer. There is no fixture data.

## What works

| Feature | Where | Data source |
| --- | --- | --- |
| Observe any address: balance, nonce, bytecode, EIP-7702 detection | `/observe/[address]` | Robinhood testnet RPC, pinned to one block |
| Recent activity, token holdings, verification, labels | same | Blockscout explorer API v2 |
| 12 deterministic signals, each with evidence | same, Signals tab | Rule engine over the facts above |
| Canonical report and its keccak256 hash | same, Raw tab | Deterministic. Anyone can recompute it |
| Record an observation on-chain (simulate → sign → confirm) | same, Overview tab | `EoSRegistry` contract |
| Wallet connect (EIP-6963), wrong-network switch | header | wagmi + viem |
| Watchlist (local-first, syncs across tabs) | `/watchlist`, sidebar | Browser storage only |
| Launch control room: token identity read on-chain, checklist, links | `/launch` | RPC + configuration |
| Network health | `/status`, homepage pulse | RPC + explorer |

## How to test (2 minutes)

1. Open the app and click **Open the Eye**.
2. Click an example target (for example **Wrapped ETH**), or paste any Robinhood testnet address.
3. Look at the source tags (`RPC`, `SAMPLE`), the **Signals** tab (each signal lists its evidence) and the **Raw** tab (the canonical report and its hash).
4. Click **Watch**, then open `/watchlist`.
5. Optional: connect a wallet that holds testnet ETH ([faucet](https://faucet.testnet.chain.robinhood.com/)) and use **Record observation**. Before you sign, the app shows the action, network, contract, parameters and effect.

## Monorepo layout

```text
eos/
├─ apps/web/                     Next.js 16 app (App Router, React 19, Tailwind v4)
│  ├─ src/app/                   routes: (marketing) /, /launch, /about · (app) /observe, /watchlist, /status · api/observe
│  ├─ src/components/
│  │  ├─ ui/                     shadcn-style primitives reskinned to EoS (button, panel, dialog, tabs…)
│  │  ├─ brand/                  EosMark (original SVG), EyeGlyph (state glyph)
│  │  ├─ layout/                 header, footer, nav, app sidebar
│  │  ├─ marketing/              homepage sections 01–08
│  │  ├─ motion/                 GSAP controllers (hero choreography, scroll reveals, eye focus)
│  │  ├─ web3/                   providers, wallet button, connect dialog, tx status, address
│  │  └─ webgl/eye/              original Eye shader, quality tiers, fallback, island
│  ├─ src/features/
│  │  ├─ observe/                schemas, signal catalog + engine, report hash, UI, hooks
│  │  ├─ watchlist/              local-first store + UI
│  │  ├─ launch/                 launch config, checklist, token identity, curve illustration
│  │  └─ network/                network pulse
│  ├─ src/lib/                   chain config (single source), env (Zod), contracts, errors, format, motion, eye state
│  ├─ src/server/                server-only: RPC client, explorer client, observe service, rate limit, logging
│  └─ tests/                     unit/ component/ (Vitest) · e2e/ (Playwright)
├─ packages/contracts/           Foundry: EoSRegistry.sol, tests, deploy script, deployments/<chainId>.json, generated ABI
├─ assets/                       original brand and marketing source art (not shipped as-is)
├─ docs/                         blueprint, design system, architecture, launch runbook, showcase post
└─ scripts/                      asset optimisation
```

## Development

Requirements: Node ≥ 20.9 (22 LTS recommended), pnpm 10, and optionally Foundry for contracts.

Step-by-step guide in Vietnamese (Windows, troubleshooting): [docs/HUONG_DAN_CHAY.md](docs/HUONG_DAN_CHAY.md).

```bash
pnpm install
cp apps/web/.env.example apps/web/.env.local   # optional: every value has a working default
pnpm dev                                        # http://localhost:3000
```

Quality gates:

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build
pnpm test:e2e            # Playwright against a production server (hits real testnet)
pnpm contracts:test      # forge test (run `pnpm --filter @eos/contracts setup` once)
```

## Contracts

`EoSRegistry` is an owner-less, append-only log. `recordObservation(target, reportHash, signalCount, maxSeverity)` stores who observed what and when, then emits `ObservationRecorded`. It holds no funds and has no admin functions.

Deploy to Robinhood testnet with a Foundry keystore. The private key never touches the repository:

```bash
cast wallet import eos-deployer --interactive          # once
pnpm --filter @eos/contracts deploy:testnet           # broadcasts + writes deployments/46630.json
```

The web app reads the address only from `packages/contracts/deployments/46630.json`. Rebuild the app after deploying.

## Architecture notes

- **Server Components by default.** Client boundaries are limited to the wallet, the forms, GSAP, WebGL and query views.
- **The observe flow** is input → Zod → `POST /api/observe` → RPC (required) + explorer (degrades gracefully) → normalize → signal engine → typed result → TanStack Query → UI.
- **Chain facts and indexed data stay separate.** RPC failure aborts the observation. If the explorer fails, the result still renders with a visible notice.
- **The Eye is a state metaphor.** `lib/eye/eye-state.ts` drives both the shader and the app glyph: dormant, focus, scanning, result, pending, confirmed, error.
- **Landing backdrop:** the Evil Eye is a fixed background behind the whole landing page (`components/marketing/landing-backdrop.tsx`). Scrolling out of the hero glides it to the centre and dims it about 74% so content stays readable, and the final section lifts the dim to return to the Eye. Placement goes through `lib/eye/eye-stage.ts`, which the canvas reads every frame without React re-renders. With reduced motion the Eye still dims but stays in place.
- **The Eye** is the React Bits [Evil Eye](https://reactbits.dev/backgrounds/evil-eye) shader, ported to raw WebGL with its eye math unchanged. EoS adds an offset so the eye sits center-right (or top on mobile), an ignite intro, and eye-state control: the pupil contracts and the flames speed up while observing, it dilates on a result, flares when a transaction is confirmed, and tints to blood on error. `scripts/render-eye-poster.mjs` renders one frame from the same shader as the static fallback, and `.eos-eye-poster` mirrors `eyeLayout()` so the switch is seamless.
- **WebGL** uses raw WebGL1 (no OGL or Three.js needed for one full-screen shader). It caps DPR, picks a quality tier (high / medium / low / static), samples frame time to downgrade, pauses off-screen or in a hidden tab, and falls back on context loss. With reduced motion it shows the rendered poster frame.
- **Security:** CSP and security headers, Zod at every external boundary, no client-controlled upstream URLs, a per-IP rate limit on `/api/observe`, no secrets in the client bundle, and request logs that never include payloads.

## Versions (at initialisation)

Next.js 16.3.8 · React 19.2.8 · TypeScript 5.9 · Tailwind CSS 4.3 · wagmi 3.7 · viem 2.57 · TanStack Query 5.104 · GSAP 3.15 · Zod 4.6 · Vitest 5 · Playwright 1.63 · Foundry 1.8.4 · solc 0.8.30

## Known limitations

- Activity metrics come from the latest page of indexed transactions (up to 50), not full history. The UI labels them `SAMPLE`.
- The rate limiter is in-memory, so it is per server instance. Swap in a shared store before heavy traffic.
- The watchlist is stored per browser. A Supabase sync, which matches `watchlist_items` in `docs/TECH_ARCHITECTURE.md`, is the planned P1.
- vibe/vibe has no public API, so launch state comes from configuration (`NEXT_PUBLIC_EOS_TOKEN_ADDRESS`, `NEXT_PUBLIC_VIBEVIBE_PROJECT_URL`) and is never scraped.

## Credits

- Hero Evil Eye shader and noise texture: [React Bits](https://reactbits.dev/backgrounds/evil-eye) by David Haz (MIT + Commons Clause). It is adapted here as part of the product, not redistributed as a component.

## Brand / IP

All brand art comes from the EoS pack in `assets/`: logo mark, app icon, wordmarks, X banner and OG card. `pnpm assets:optimize` regenerates every web size from those originals (header and footer marks, favicon and apple icon, hero emblem, social cards, and the downloadable brand kit at `/launch`). The concept screenshots (`marketing/eos-cinematic-hero-v1.png`, `eos-landing-hero-code-vibe.png`, `ui/eos-dashboard-showcase.png`) contain illustrative numbers, so they are kept for social use only and never shown in the product UI.

EoS is an original brand inspired by the watchful-eye motif of dark fantasy. It does not use film imagery, logos, quotes or typefaces from any franchise, and it is not affiliated with Robinhood or vibe/vibe. Testnet only. No real funds.
