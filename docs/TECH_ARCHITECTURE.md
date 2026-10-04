# EoS — Technical Architecture

# 1. Stack

```text
Runtime / Framework
- Node.js current supported LTS for deployment
- Next.js 16.3.x (latest patched release)
- React 19.2
- TypeScript strict

Styling / UI
- Tailwind CSS v4
- shadcn/ui
- Lucide React

Motion / Graphics
- GSAP
- @gsap/react
- Three.js
- @react-three/fiber
- @react-three/drei
- selected React Bits source/components
- selected ThreeUI source concepts/components

Web3
- wagmi
- viem
- TanStack Query
- Reown AppKit OR custom connectors
- Foundry
- Solidity
- OpenZeppelin

Backend
- Supabase PostgreSQL
- Next.js server functions / route handlers

Validation
- Zod

Observability
- Sentry
- Vercel Analytics / Speed Insights as desired

Testing
- Vitest
- Testing Library
- Playwright
```

---

# 2. Version Policy

Do not blindly pin old versions from AI memory.

At project initialization:

1. install current stable/patched packages,
2. commit lockfile,
3. record versions in README,
4. use Dependabot/Renovate if desired,
5. apply security releases promptly.

Especially keep Next.js on a current patched Active LTS release.

---

# 3. Rendering Strategy

Server Component by default.

Client Components only for:

```text
wallet
forms requiring browser state
WebGL
GSAP DOM timelines
interactive charts
```

Good:

```text
Server Page
├─ static copy
├─ server-fetched data
└─ ClientIsland
```

Bad:

```text
"use client"

export default function EntireWebsite() {}
```

---

# 4. Hero Isolation

```text
HeroSection (server wrapper)
├─ HeroCopy
├─ HeroActions
└─ EyeIsland (dynamic client)
```

EyeIsland:

```ts
dynamic(() => import("./eye-island"), {
  ssr: false,
  loading: () => <EyeFallback />
})
```

---

# 5. Web3 Configuration

Keep all chain definitions in:

```text
src/lib/chain/
├─ chains.ts
├─ transports.ts
├─ wagmi.ts
└─ explorers.ts
```

Do not repeat:

```text
chainId
rpc
explorer
```

inside components.

Robinhood testnet values should be populated from official current configuration at implementation time.

---

# 6. Contract Layer

```text
packages/contracts/
├─ src/
├─ script/
├─ test/
├─ foundry.toml
└─ deployments/
```

Web client:

```text
src/lib/contracts/
├─ abi/
├─ addresses.ts
└─ actions.ts
```

Never manually copy deployment address into multiple files.

---

# 7. Observe Service

Interface:

```ts
type ObserveTarget = {
  chainId: number
  address: `0x${string}`
}

type Observation = {
  target: `0x${string}`
  chainId: number
  kind: "wallet" | "contract" | "unknown"
  nativeBalance: string
  transactionCount?: number
  recentActivity: ActivityItem[]
  signals: Signal[]
  observedAt: string
}
```

Separate:

```text
fetch
normalize
analyze
present
```

---

# 8. Signal Engine

Do deterministic rules first.

Example:

```text
burst activity
new counterparty
contract deployment
large relative transfer
repeated calls
rapid sequential transactions
```

Each signal:

```ts
type Signal = {
  id: string
  type: string
  severity: "info" | "low" | "medium" | "high"
  title: string
  explanation: string
  evidence: Evidence[]
}
```

AI may explain signals later, but rule evidence remains primary.

---

# 9. Caching

Marketing:

- static/cache aggressively.

Chain data:

- short TTL,
- query caching,
- manual refresh.

Personal watchlists:

- user-specific,
- do not leak cross-user cache.

---

# 10. Database Sketch

```sql
profiles
- id
- created_at

wallet_links
- id
- profile_id
- address
- chain_id
- created_at

watchlists
- id
- profile_id
- name

watchlist_items
- id
- watchlist_id
- address
- chain_id
- label
- created_at

observations
- id
- address
- chain_id
- payload_json
- observed_at

feedback
- id
- profile_id
- message
- created_at
```

Use RLS if personal data is stored in Supabase.

---

# 11. Security Boundaries

Browser can know:

```text
public RPC
chain ID
explorer URL
public Supabase anon key
public WalletConnect/Reown project ID as intended by provider
```

Browser must not receive:

```text
service role key
private AI key
private indexing key
admin secrets
signer private keys
```

---

# 12. Transaction UX Contract

Any write action must expose:

```text
action name
network
contract
important params
expected effect
wallet confirmation
tx hash
receipt
error
```

Never present an unexplained "Confirm" button.

---

# 13. Error Model

Normalize errors:

```ts
type AppErrorCode =
  | "INVALID_ADDRESS"
  | "UNSUPPORTED_CHAIN"
  | "RPC_UNAVAILABLE"
  | "RATE_LIMITED"
  | "WALLET_REJECTED"
  | "TX_REVERTED"
  | "UNKNOWN"
```

UI maps codes to human-readable copy.

Log technical stack separately.

---

# 14. API Shape

Example:

```text
POST /api/observe
```

Input:

```json
{
  "address": "0x...",
  "chainId": 123
}
```

Response:

```json
{
  "data": {
    "target": "0x...",
    "kind": "wallet",
    "signals": []
  },
  "meta": {
    "observedAt": "..."
  }
}
```

No uncontrolled proxy endpoint.

---

# 15. Rate Limiting

Protect:

- observe,
- AI analysis,
- expensive RPC fanout.

Use a server-side rate limiter when public traffic begins.

---

# 16. Logging

Structured fields:

```text
requestId
route
chainId
operation
durationMs
status
errorCode
```

Avoid logging full sensitive payloads by default.

---

# 17. CI

On PR:

```text
pnpm lint
pnpm typecheck
pnpm test
pnpm build
playwright critical smoke
```

Deploy preview on Vercel.

---

# 18. Git Strategy

```text
main
feature/*
fix/*
chore/*
```

No direct unreviewed production changes if multiple contributors.

Commit style:

```text
feat(observe): add contract detection
fix(webgl): cap mobile dpr
chore(deps): update next patch
```

---

# 19. Performance Architecture

Lazy load:

- eye scene,
- complex visualization,
- wallet modal if library permits,
- noncritical marketing effects.

Preload:

- critical font subset,
- hero poster if fallback,
- minimal above-fold assets.

Pause canvas:

- offscreen,
- hidden tab,
- reduced-motion where appropriate.

---

# 20. Bundle Discipline

Before launch:

```text
analyze bundle
remove duplicate animation libs
remove unused icon packages
remove unused three helpers
tree-shake large utilities
```

A "premium" site that janks is not premium.

---

# 21. WebGL Failure Handling

Cases:

```text
WebGL unavailable
shader compile fails
context lost
low-power device
```

Fallback:

```text
static eye image
+ radial CSS glow
+ grain
```

The product remains usable.

---

# 22. Testing the Eye

Do not snapshot shader pixels as the primary test.

Test:

- fallback renders,
- no crash without WebGL,
- quality mode changes,
- reduced motion,
- canvas pauses,
- overlay remains clickable.

---

# 23. Deployment

Recommended:

```text
Frontend / Next:
Vercel

Database:
Supabase

Contracts:
Robinhood Chain testnet

Token launch:
vibe/vibe testnet
```

Use preview deployments for every major visual iteration.

---

# 24. Production Headers

Configure:

- Content-Security-Policy,
- Referrer-Policy,
- X-Content-Type-Options,
- Permissions-Policy as appropriate.

Be careful to include required wallet/RPC/WebGL asset origins.

---

# 25. Sentry

Capture:

- frontend crash,
- route handler errors,
- RPC failures,
- transaction flow errors.

Tag:

```text
chainId
feature
release
```

Never attach secrets.

---

# 26. Agent-friendly Development

Keep:

```text
AGENTS.md
README.md
docs/
.env.example
```

Current architecture decisions should be explicit.

Agents should not infer blockchain configuration from stale model knowledge.

---

# 27. Definition of Technical Quality

The final build should have:

```text
0 TypeScript errors
0 lint errors
0 known hydration warnings
0 console spam
0 exposed secrets
0 fake production metrics
0 essential interaction dependent on WebGL
0 unbounded animation loops
```
