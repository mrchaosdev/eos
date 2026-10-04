# EoS — Master Product Blueprint
## Eye of Sauron — A Cinematic On-Chain Intelligence Experience

> **Status:** Build-ready specification  
> **Target:** vibe/vibe testnet on Robinhood Chain testnet  
> **Primary category:** Vibecoded / Product  
> **Frontend priority:** Cinematic, immersive, high-performance, mobile-safe  
> **Build philosophy:** Product first. Spectacle second. Every effect must communicate state.

---

# 0. Executive Summary

**EoS** is a dark-fantasy-inspired Web3 product experience built around a single visual metaphor:

> **The Eye sees the chain.**

The product should feel like a living observation system rather than a generic token landing page.

The visitor lands in a nearly black world. A fiery, reactive eye emerges from darkness. The eye follows the pointer subtly. As the user scrolls, the site transitions from mythic atmosphere into a functional on-chain interface: network state, project intelligence, activity, token launch information, bonding-curve access, wallet actions, and public project proof.

The experience must avoid the common failure mode of Web3 sites:

- too many particles,
- random gradients,
- glassmorphism everywhere,
- unreadable typography,
- meaningless motion,
- 15MB initial payload,
- GPU melting on mobile,
- fake dashboards with no product flow.

Instead, EoS uses **one dominant motif** — the Eye — and builds the entire visual and interaction language around observation, focus, scanning, heat, embers, rings, and signal.

---

# 1. Product Positioning

## 1.1 Core idea

EoS is positioned as an **on-chain observation / intelligence interface**.

For the first launchable MVP, the product may focus on a practical capability such as:

- observing Robinhood Chain testnet activity,
- reading wallet/token activity,
- summarizing project/token signals,
- showing contract and transaction intelligence,
- visualizing EoS token / vibe-vibe launch state,
- presenting a usable on-chain scan flow.

The MVP does **not** need to become a complete analytics company before launch.

It needs to prove:

1. there is a real product,
2. it has a usable flow,
3. it interacts with testnet/on-chain data,
4. it has a public project identity,
5. its vibe/vibe token launch is connected to the product narrative.

---

# 2. Brand Direction

## 2.1 Name

**EoS**

Long form concept:

**Eye of Sauron**

Recommended public lockup:

```text
EoS
THE EYE SEES THE CHAIN
```

Alternative product descriptors:

```text
EoS — On-chain Intelligence
EoS — Observe Everything
EoS — The Chain Is Watching
EoS — See What Others Miss
```

### Important IP note

"Eye of Sauron" is strongly associated with Tolkien / The Lord of the Rings.

For a public or commercial launch, the safer branding strategy is:

- make **EoS** the primary brand,
- create an original eye symbol,
- avoid copyrighted movie imagery,
- avoid LOTR character names, quotes, logos, typefaces, or copied art,
- treat "Eye of Sauron" as inspiration/codename unless rights are confirmed.

The design can preserve the dark watchful-eye fantasy without copying protected assets.

---

# 3. Brand Personality

EoS should feel:

- ominous,
- intelligent,
- precise,
- premium,
- dangerous but controlled,
- ancient + technological,
- dark fantasy + cyber intelligence,
- high signal,
- not childish,
- not meme-spam,
- not generic "purple Web3".

Keywords:

```text
watch
observe
scan
signal
heat
ember
ring
focus
oracle
sentinel
shadow
chain
trace
reveal
```

---

# 4. Design North Star

## 4.1 Visual statement

Imagine:

```text
ancient obsidian temple
+
living fiery eye
+
military intelligence console
+
premium WebGL product site
+
on-chain terminal
```

Not:

```text
generic crypto gradient
+
random cards
+
floating coins
+
purple neon
```

---

# 5. Technology Stack

## 5.1 Frontend — chosen stack

```text
Next.js 16.3.x
React 19.2
TypeScript
App Router
Tailwind CSS v4
shadcn/ui
GSAP
@gsap/react
React Bits
Three.js
@react-three/fiber
@react-three/drei
Lenis (optional, gated)
Lucide React
Motion only when a tiny local animation is simpler than GSAP
```

### Why Next.js instead of plain Vite

Use Next.js because EoS needs:

- high quality public landing/SEO,
- application routes,
- Server Components for non-interactive sections,
- metadata/OpenGraph support,
- route-level code splitting,
- server functions/API endpoints when useful,
- easy Vercel deployment,
- future expansion without restructuring the whole product.

The 3D/WebGL layer remains isolated in **client islands**.

Do **not** make the root layout a client component.

---

# 6. Web3 Stack

```text
wagmi
viem
TanStack Query
Reown AppKit or a clean custom wallet modal
```

Responsibilities:

### viem
- RPC transport,
- typed reads/writes,
- transaction receipts,
- formatting,
- contract interaction.

### wagmi
- React hooks,
- wallet state,
- chain switching,
- transaction lifecycle.

### TanStack Query
- caching,
- async query state,
- background refresh,
- dedupe.

### Wallet layer
Use either:

**Option A — Recommended**
- Reown AppKit

or

**Option B — Maximum visual control**
- custom wallet button + wagmi connectors.

For a highly branded EoS interface, Option B can look better, but Option A is faster and battle-tested.

---

# 7. Smart Contract / On-chain Layer

Use:

```text
Solidity
Foundry
OpenZeppelin
```

Do not write a custom bonding curve solely to duplicate vibe/vibe.

The vibe/vibe bonding curve is the launch venue.

EoS smart contracts should exist only if the product itself needs them.

Potential EoS testnet contract:

```text
EoSRegistry
- register scan request hash
- attest analyzed address/contract
- emit ScanCreated
- emit ObservationRecorded
```

This creates real on-chain functionality without pretending the product requires a huge protocol.

---

# 8. Backend

Recommended:

```text
Supabase
PostgreSQL
Supabase Auth (only if accounts are actually needed)
Supabase Storage
Supabase Edge Functions only for suitable small tasks
```

Possible data:

```text
profiles
wallet_links
scan_requests
scan_results
watchlists
project_signals
feedback
launch_events
```

Keep wallet/on-chain truth on-chain.

Use Supabase for:

- user preferences,
- cached analysis,
- saved watchlists,
- public project metadata,
- analytics-friendly application data.

---

# 9. Optional AI Layer

If EoS includes AI interpretation:

```text
AI Gateway abstraction
└── provider adapters
    ├── OpenAI
    ├── Anthropic
    └── local/open model later
```

Never put provider SDK calls directly across React components.

Use:

```text
src/lib/ai/
  client.ts
  schemas.ts
  prompts.ts
  providers/
```

Output must be schema-validated.

Recommended:

```text
Zod
```

AI is not the visual gimmick.

AI should transform raw chain activity into useful observations.

---

# 10. Reference Libraries — Division of Responsibility

## React Bits

Use for:

- **Evil Eye** hero inspiration/background,
- text reveals,
- subtle cursor interactions,
- one or two cards,
- select micro-interactions.

Do not paste 20 React Bits components onto one page.

### High-value candidates

```text
Evil Eye
Decrypted Text
Scroll Reveal
Glare Hover
Electric Border
Spotlight Card
Crosshair
Target Cursor
Grainient / subtle texture
```

Rule:

> If two effects visually compete, delete one.

---

## ThreeUI

Use for:

- WebGL inspiration,
- shader ideas,
- one secondary immersive scene,
- premium 3D visual primitives,
- optional structure/data visualization.

Potential use:

- an orbital structure scene for "Observation Network",
- shader plane behind the analytics section,
- ember / distortion field between hero and product.

ThreeUI should not become a dependency dump.

Copy/adapt only the primitives that fit EoS.

---

## GSAP

GSAP owns **timeline choreography**.

Use for:

- hero intro,
- section reveals,
- pinned product storytelling,
- eye-to-dashboard transition,
- text masks,
- scroll-linked state,
- stagger,
- parallax,
- controlled UI state animation.

Use:

```text
gsap
@gsap/react
ScrollTrigger
SplitText where licensing/package setup permits
```

Centralize major timelines.

Do not let every component create unrelated ScrollTriggers.

---

## shadcn/ui

shadcn owns **functional interface primitives**:

```text
Button
Dialog
Drawer
Sheet
Tabs
Tooltip
Popover
Command
Dropdown Menu
Table
Skeleton
Sonner
Input
Textarea
Select
Badge
Card primitives where useful
```

Every shadcn component must be reskinned to EoS.

Default shadcn appearance must never survive into production.

---

# 11. Package Manager

Use:

```text
pnpm
```

Reasons:

- fast,
- strict dependency layout,
- good workspace support,
- clean monorepo path if contracts are separated.

---

# 12. Repository Strategy

Recommended monorepo:

```text
eos/
├─ apps/
│  └─ web/
├─ packages/
│  ├─ contracts/
│  ├─ ui/
│  ├─ config/
│  └─ types/
├─ docs/
│  ├─ MASTER_BLUEPRINT.md
│  ├─ DESIGN_SYSTEM.md
│  └─ TECH_ARCHITECTURE.md
├─ AGENTS.md
├─ pnpm-workspace.yaml
└─ package.json
```

For fastest MVP, a single Next app + `contracts/` directory is acceptable.

Do not monorepo for ego.

Use it only if separation is useful.

---

# 13. Route Map

```text
/
├─ /observe
├─ /observe/[address]
├─ /watchlist
├─ /launch
├─ /about
├─ /docs
└─ /status
```

MVP priority:

```text
P0 /
P0 /observe
P0 /observe/[address]
P0 /launch
P1 /watchlist
P1 /about
P2 /docs
P2 /status
```

---

# 14. Homepage Storyboard

## Section 01 — The Awakening

Full viewport.

Nearly black.

The Evil Eye slowly forms in darkness.

No giant nav card.

Minimal top navigation.

Headline appears only after the eye becomes visible.

Recommended copy:

```text
THE EYE SEES THE CHAIN.
```

Subline:

```text
Observe contracts, wallets and signals before the noise sees you.
```

CTA:

```text
[ OPEN THE EYE ]
[ VIEW LAUNCH ]
```

Visual behavior:

1. initial black screen,
2. faint ember noise,
3. iris ignites,
4. cursor produces tiny eye response,
5. title reveals by masked lines,
6. CTA fades upward,
7. scroll indicator appears.

No fake loading screen longer than necessary.

---

## Section 02 — The Gaze

Purpose: explain what EoS actually does.

Three statements:

```text
TRACE
Follow activity through the chain.

INTERPRET
Turn raw transactions into useful signals.

WATCH
Keep critical addresses and contracts in sight.
```

Animation:

- each statement enters the Eye's "field of vision",
- a thin red scan line crosses the section,
- active statement glows,
- surrounding content dims.

---

## Section 03 — Live Observe Demo

This is where the product proves it is real.

A large framed application window appears.

Input:

```text
0x... wallet or contract
```

CTA:

```text
OBSERVE
```

Demo result:

```text
Address
Type
Balance / holdings
Recent activity
Contract status
Transaction count
Signals
Risk flags
Network
Last observed
```

For testnet, show genuine supported data when possible.

Never label fake fixture data as live.

If demo mode exists:

```text
DEMO DATA
```

must be visible.

---

## Section 04 — The Signal Chamber

Visualize data as concentric rings around a center.

Potential metrics:

```text
transactions
counterparties
contract calls
token interactions
activity intensity
```

A ring expands when a signal is selected.

Use WebGL only if the visualization materially improves the story.

Otherwise, SVG + GSAP will be faster.

---

## Section 05 — How EoS Works

Four-stage horizontal/pinned narrative:

```text
01 TARGET
Address enters the Eye.

02 TRACE
EoS reads observable chain state.

03 INTERPRET
Signals are normalized and analyzed.

04 REVEAL
The user receives a structured observation.
```

GSAP ScrollTrigger may pin this section on desktop.

Mobile should use normal vertical cards.

---

## Section 06 — Token / vibe-vibe Launch

This section connects the product to the launch.

Title:

```text
THE EYE HAS A MARKET.
```

Show:

```text
EoS token
network
vibe/vibe testnet link
bonding curve status
launch state
contract/token address when available
```

CTA:

```text
ENTER THE CURVE
```

Secondary:

```text
VIEW ON VIBE/VIBE
```

Visual:

- curve drawn as glowing ember trajectory,
- current state represented by eye aperture width,
- confirmed transaction causes a controlled flare.

Do not invent token economics in the UI before finalized.

---

## Section 07 — Proof of Build

This is important for builder credibility.

Display:

```text
LIVE MVP
ROBINHOOD TESTNET
PUBLIC REPOSITORY
VIBE/VIBE LAUNCH
```

Optional cards:

```text
GitHub
Demo
Contract
Launch
X
```

The site should make judging easy.

---

## Section 08 — Final Summoning CTA

Return visually to the Eye.

Copy:

```text
NOTHING ON-CHAIN IS INVISIBLE.
```

CTA:

```text
OPEN THE EYE
```

Footer remains clean.

---

# 15. App Screen — /observe

Unlike the homepage, the application should be calmer.

Layout:

```text
┌─────────────────────────────────────────────────────────────┐
│ EoS       Observe     Watchlist      Launch       0x12…89  │
├───────────────┬─────────────────────────────────────────────┤
│               │ Search / Target                            │
│ Watchlist     ├─────────────────────────────────────────────┤
│               │ Overview                                   │
│ Saved target  │                                             │
│ Saved target  │ Activity / Signal Panels                   │
│               │                                             │
│               │ Timeline                                    │
│               │                                             │
└───────────────┴─────────────────────────────────────────────┘
```

The eye becomes a small status glyph, not a giant background.

Functional interface > spectacle.

---

# 16. Scan Result Information Architecture

Header:

```text
Address / ENS if available
Type
Network
Copy
Explorer
Watch
Refresh
```

Primary metrics:

```text
Native balance
Transactions
First seen
Last seen
Counterparties
Contracts interacted
```

Panels:

```text
Overview
Activity
Tokens
Contracts
Signals
Raw
```

Signal cards:

```text
HIGH ACTIVITY
NEW COUNTERPARTY
CONTRACT CREATION
LARGE TRANSFER
REPEATED INTERACTION
UNUSUAL BURST
```

Avoid calling something "malicious" unless the detection logic actually supports that conclusion.

Use evidence-oriented language.

---

# 17. Launch Screen

`/launch` should behave like a launch control room.

Modules:

```text
Project identity
Network connection
Wallet state
Token metadata
vibe/vibe launch status
Bonding curve link
Launch checklist
Public links
```

Checklist:

```text
✓ Wallet connected
✓ Robinhood testnet selected
✓ Product MVP online
✓ Public social account linked
✓ Project metadata complete
✓ Token/project launched on vibe/vibe
✓ Showcase post prepared
```

If vibe/vibe does not expose APIs, use explicit outbound actions and user-confirmed state rather than scraping.

---

# 18. Visual System

## 18.1 Color strategy

EoS is **not pure black + pure red**.

Use layered near-blacks with ember accents.

Core palette:

```text
Void        #050505
Obsidian    #0A0A0B
Ash         #121214
Iron        #1A1A1D
Smoke       #2A2728

Bone        #E9E2D6
Muted Bone  #A69E92

Ember       #FF4D1F
Inferno     #FF6A00
Molten      #FFB000
Blood       #8E160F
Deep Blood  #460906
```

Optional signal states:

```text
Safe/OK     #8FAF87
Info        #8D9BA8
Warning     #D99A3D
Danger      #D34B3F
```

Keep status colors subdued enough to coexist with Ember.

---

## 18.2 CSS theme tokens

Example:

```css
:root {
  --background: oklch(0.12 0.005 30);
  --foreground: oklch(0.92 0.018 75);

  --card: oklch(0.155 0.006 30);
  --card-foreground: var(--foreground);

  --primary: oklch(0.68 0.22 38);
  --primary-foreground: oklch(0.11 0.01 30);

  --secondary: oklch(0.20 0.008 30);
  --secondary-foreground: var(--foreground);

  --muted: oklch(0.19 0.006 30);
  --muted-foreground: oklch(0.65 0.012 60);

  --accent: oklch(0.74 0.20 55);
  --accent-foreground: oklch(0.11 0.01 30);

  --destructive: oklch(0.58 0.21 27);

  --border: oklch(0.26 0.012 35 / 0.72);
  --input: oklch(0.20 0.008 30);
  --ring: oklch(0.68 0.22 38);

  --radius: 0.85rem;
}
```

Tune visually.

Use CSS variables, not hard-coded colors across components.

---

# 19. Typography

Recommended direction:

### Display
Use a sharp editorial serif or cinematic display face with a legally usable license.

Examples to evaluate:

```text
Cinzel
Cormorant Garamond
Instrument Serif
DM Serif Display
```

### Product UI
Use:

```text
Geist
Inter
IBM Plex Sans
```

### Mono
Use:

```text
Geist Mono
IBM Plex Mono
```

Recommended stack:

```text
Display: Cinzel
UI: Geist
Mono: Geist Mono
```

Do not use fantasy font for body text.

---

# 20. Type Scale

Desktop:

```text
Hero XL      clamp(4.5rem, 11vw, 10rem)
H1           clamp(3rem, 7vw, 7rem)
H2           clamp(2.4rem, 5vw, 5rem)
H3           clamp(1.7rem, 3vw, 2.75rem)
Body L       1.125rem
Body         1rem
Small        0.875rem
Micro        0.75rem
```

Use tight tracking for giant display copy.

Use generous line height for body.

---

# 21. Grid

Marketing:

```text
max width: 1440px
content width: 1280px
12-column desktop
6-column tablet
4-column mobile
```

Application:

```text
max width: none
sidebar: 260–300px
content: flexible
right inspector: optional 320–380px
```

---

# 22. Surfaces

Use three surface families.

### Void
No card. Content directly on darkness.

### Obsidian panel
Matte, slight transparency.

### Molten edge
Rare premium state with a warm edge highlight.

Avoid excessive glass.

A product about darkness should use material contrast, not translucent blur everywhere.

---

# 23. Borders

Default:

```text
1px low-contrast iron border
```

Active:

```text
subtle ember inner glow
```

Critical:

```text
ember / blood edge
```

Never outline every element red.

---

# 24. Buttons

Primary button:

```text
OPEN THE EYE
```

Style:

- dark body,
- ember border,
- warm internal glow on hover,
- 2–4px controlled pointer attraction,
- no giant scale jump.

Secondary:

- transparent,
- bone text,
- iron border.

Danger:

- blood tone,
- no bright candy red.

Wallet button:

- compact,
- address first,
- chain indicator,
- connection state.

---

# 25. Eye Interaction System

The Eye is the design system's "living state indicator."

## State 1 — Dormant

```text
low brightness
slow smoke
small aperture
```

## State 2 — Focus

Triggered when pointer approaches CTA.

```text
iris turns toward target
brightness +8–12%
tiny pupil contraction
```

## State 3 — Scanning

Triggered when user starts Observe.

```text
horizontal scan
aperture narrows
ring pulse
```

## State 4 — Result

```text
iris opens
signal ring appears
```

## State 5 — Transaction Pending

```text
slow rhythmic ember pulse
```

## State 6 — Transaction Confirmed

```text
single flare
then settle
```

## State 7 — Error

```text
brief distortion
dark blood tint
no screen shake spam
```

This makes visual effects functional.

---

# 26. Motion Principles

## Rule 1 — Motion communicates hierarchy

Animate the thing the user should look at.

## Rule 2 — One dominant movement at a time

Never:

```text
background spinning
+ cards floating
+ text scrambling
+ cursor trail
+ parallax
+ particles
```

simultaneously.

## Rule 3 — Fast UI, slow atmosphere

Functional UI:

```text
120–260ms
```

Atmosphere:

```text
1.2–8s
```

## Rule 4 — Scroll motion is progressive enhancement

All content must exist without ScrollTrigger.

## Rule 5 — Reduced motion is first-class

Respect:

```css
@media (prefers-reduced-motion: reduce)
```

Disable or simplify:

- parallax,
- pinned sequences,
- cursor-follow,
- continuous background motion.

---

# 27. GSAP Architecture

Create:

```text
src/lib/motion/
├─ gsap.ts
├─ presets.ts
├─ timings.ts
└─ reduced-motion.ts
```

Component hooks:

```text
src/hooks/
├─ use-hero-timeline.ts
├─ use-scroll-reveal.ts
└─ use-reduced-motion.ts
```

Never scatter:

```ts
gsap.registerPlugin(...)
```

across dozens of components.

Register centrally.

Use `useGSAP()` for React lifecycle cleanup.

---

# 28. WebGL Architecture

Create:

```text
src/components/webgl/
├─ eye/
│  ├─ eye-canvas.tsx
│  ├─ eye-scene.tsx
│  ├─ eye-material.ts
│  ├─ eye-controller.ts
│  └─ eye-fallback.tsx
├─ ember-field/
└─ signal-orbit/
```

Rules:

- dynamic import WebGL,
- `ssr: false` only for the WebGL island,
- static fallback image/gradient,
- cap DPR,
- pause rendering when offscreen,
- pause when tab hidden,
- adaptive quality,
- mobile quality tier,
- no WebGL for basic cards.

---

# 29. Performance Budget

Desktop target:

```text
LCP < 2.5s
CLS < 0.1
INP < 200ms
```

Initial JS target:

```text
marketing route:
keep critical JS disciplined;
3D chunks lazy-loaded
```

WebGL:

```text
DPR:
desktop max 1.5–2
mobile max 1–1.25
```

Textures:

```text
AVIF/WebP where appropriate
KTX2 if using large GPU textures
```

Models:

```text
glTF/GLB
Draco / Meshopt if useful
```

Do not autoplay 4K video as hero background.

---

# 30. Responsive Strategy

## Desktop

Full cinematic experience.

## Tablet

Reduce:

- parallax depth,
- number of particles,
- pinned duration.

## Mobile

Replace complex pinned storytelling with a vertical flow.

Eye:

- lower shader steps,
- lower DPR,
- slower cursor equivalent via gyroscope only if explicitly enabled,
- otherwise static/ambient.

Never require hover to understand a control.

---

# 31. Accessibility

Required:

- semantic HTML,
- correct heading order,
- visible focus,
- keyboard navigation,
- `aria-live` for transaction status,
- labels on address input,
- status not communicated by color only,
- reduced motion,
- sufficient body contrast.

Canvas must not contain essential text.

Essential information must exist in DOM.

---

# 32. Component Taxonomy

## primitives

```text
Button
Badge
IconButton
Input
Textarea
Select
Tooltip
Dialog
Drawer
Tabs
Table
Skeleton
Toast
```

## brand

```text
EosMark
EyeGlyph
EmberDivider
SignalDot
RuneFrame
ObsidianPanel
MoltenButton
```

## motion

```text
Reveal
MaskedHeading
ParallaxLayer
SectionTransition
MagneticTarget
```

## webgl

```text
EvilEyeScene
EmberField
SignalOrbit
```

## web3

```text
WalletButton
NetworkBadge
TransactionStatus
Address
ExplorerLink
ConnectGate
```

## product

```text
ObserveInput
TargetHeader
MetricGrid
ActivityTimeline
SignalCard
ContractPanel
RawEventTable
WatchButton
```

---

# 33. Proposed Directory Tree

```text
apps/web/
├─ app/
│  ├─ (marketing)/
│  │  ├─ page.tsx
│  │  ├─ about/page.tsx
│  │  └─ launch/page.tsx
│  ├─ (app)/
│  │  ├─ observe/page.tsx
│  │  ├─ observe/[address]/page.tsx
│  │  └─ watchlist/page.tsx
│  ├─ api/
│  │  └─ observe/route.ts
│  ├─ globals.css
│  ├─ layout.tsx
│  ├─ loading.tsx
│  ├─ error.tsx
│  └─ not-found.tsx
│
├─ components/
│  ├─ ui/
│  ├─ brand/
│  ├─ layout/
│  ├─ marketing/
│  ├─ product/
│  ├─ web3/
│  ├─ motion/
│  └─ webgl/
│
├─ features/
│  ├─ observe/
│  ├─ wallet/
│  ├─ watchlist/
│  └─ launch/
│
├─ hooks/
├─ lib/
│  ├─ chain/
│  ├─ contracts/
│  ├─ motion/
│  ├─ supabase/
│  ├─ analytics/
│  ├─ env/
│  └─ utils/
│
├─ server/
│  ├─ services/
│  ├─ repositories/
│  └─ schemas/
│
├─ styles/
├─ public/
│  ├─ images/
│  ├─ textures/
│  └─ models/
└─ tests/
```

---

# 34. Feature Architecture

Each feature:

```text
features/observe/
├─ components/
├─ hooks/
├─ api/
├─ schemas/
├─ types/
├─ utils/
└─ constants.ts
```

Do not create global junk drawers.

Avoid:

```text
utils.ts
helpers.ts
types.ts
```

with hundreds of unrelated exports.

---

# 35. Data Flow

Example Observe flow:

```text
User
 ↓
ObserveInput
 ↓
Zod validation
 ↓
server endpoint / service
 ↓
RPC / indexer / explorer-compatible source
 ↓
normalization
 ↓
optional analysis
 ↓
typed result
 ↓
TanStack Query cache
 ↓
UI
```

If an AI step exists:

```text
normalized deterministic data
 ↓
schema-constrained AI interpretation
 ↓
displayed separately from raw facts
```

Never let AI output overwrite chain facts.

---

# 36. Environment Variables

Example:

```bash
NEXT_PUBLIC_APP_URL=
NEXT_PUBLIC_ROBINHOOD_TESTNET_RPC_URL=
NEXT_PUBLIC_CHAIN_ID=
NEXT_PUBLIC_EXPLORER_URL=

NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=

SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

AI_PROVIDER=
AI_API_KEY=

SENTRY_DSN=
```

Do not commit real secrets.

Use `.env.example`.

---

# 37. Wallet UX

Disconnected:

```text
CONNECT
```

Connected:

```text
● Robinhood Testnet
0x12A4…89F2
```

Wrong network:

```text
SWITCH NETWORK
```

Transaction flow:

```text
READY
→ SIGN IN WALLET
→ SUBMITTED
→ CONFIRMING
→ CONFIRMED
```

Never replace specific states with a spinner forever.

Include:

- transaction hash,
- explorer link,
- retry,
- readable error.

---

# 38. Bonding Curve UX

EoS does not need to recreate vibe/vibe internals.

The EoS launch module should provide:

```text
Launch status
Token/project identity
Curve entry link
Network
Token address if provided
Public launch link
User guidance
```

If API/data is available later, enhance with:

```text
current curve state
volume
participants
market progress
```

Only show data that can be sourced accurately.

---

# 39. Project Showcase Package

Prepare:

```text
Project name: EoS
Category: Vibecoded / Product
Tagline
1-sentence pitch
Problem
Solution
Working MVP URL
vibe/vibe launch URL
GitHub
X / social presence
Screenshots
Short demo video
Robinhood testnet usage
How to test
Known limitations
```

---

# 40. Recommended Public Pitch

> **EoS is an immersive on-chain observation interface built for Robinhood Chain testnet. Enter a wallet or contract, trace its activity, surface meaningful signals, and keep targets under watch through a cinematic interface built around the Eye.**

Short:

> **The Eye sees the chain. Observe wallets, contracts and signals through EoS.**

---

# 41. MVP Scope

## P0 — Must ship

```text
✓ Premium homepage
✓ Evil Eye hero
✓ Wallet connection
✓ Robinhood testnet setup
✓ Observe address/contract
✓ Real chain data
✓ Result page
✓ Launch page
✓ vibe/vibe launch link
✓ Mobile support
✓ Public repo
✓ Project showcase assets
```

## P1

```text
Watchlist
Saved scans
AI interpretation
Activity visualization
Shareable scan URLs
OG images
```

## P2

```text
Advanced graph
Multi-chain
Alerts
Agent
Team workspace
API
```

---

# 42. Build Order

## Phase 1 — Foundation

1. Next.js scaffold
2. TypeScript strict
3. Tailwind
4. shadcn
5. fonts
6. tokens
7. layouts
8. lint/format
9. env validation

## Phase 2 — Visual prototype

1. Hero
2. Eye background
3. typography
4. navigation
5. core transitions
6. responsive fallback

## Phase 3 — Product shell

1. Observe route
2. address input
3. results skeleton
4. dashboard shell
5. wallet state

## Phase 4 — Chain

1. Robinhood testnet config
2. viem client
3. wagmi config
4. address reads
5. tx reads
6. explorer links
7. error states

## Phase 5 — Launch

1. vibe/vibe metadata
2. token/project link
3. checklist
4. showcase data

## Phase 6 — Polish

1. GSAP choreography
2. WebGL quality tiers
3. accessibility
4. performance
5. mobile
6. analytics
7. Sentry
8. OG/social assets

---

# 43. Animation Storyboard — Hero

Timeline:

```text
0.00 black
0.20 ember dust begins
0.45 first iris glow
0.90 eye contour visible
1.25 pupil focus
1.55 background breath
1.80 headline line 1 reveal
2.05 headline line 2 reveal
2.30 description
2.50 CTA
2.70 nav / scroll hint
```

Skip/diminish sequence on repeat visit if desired.

Do not block interaction until timeline completes.

---

# 44. Section Transition Concept

Instead of generic fades, use **occlusion**:

A dark elliptical mask closes like an eyelid.

Then opens into the next scene.

Use only 1–2 times in the whole experience.

Overuse makes it gimmicky.

---

# 45. Cursor

Desktop only.

Recommended:

- native cursor remains for accessibility,
- optional small ember focus halo,
- Eye tracks pointer at low amplitude.

Do not use a huge custom cursor that hides pointer precision.

For CTAs, magnetic pull max 2–4px.

---

# 46. Audio

Default: **off**.

Optional button:

```text
SOUND OFF
```

If enabled:

- low ambient rumble,
- subtle scan tone,
- confirmation cue.

Never autoplay loud audio.

Audio is P2, not MVP.

---

# 47. Loading States

Brand loading state:

```text
EyeGlyph
OBSERVING…
```

But skeletons are preferred inside app panels.

Do not make users stare at cinematic loaders for network requests.

---

# 48. Error Language

Bad:

```text
Something went wrong.
```

Better:

```text
THE EYE LOST THE SIGNAL.

RPC request failed before the target could be resolved.

[ RETRY ]
```

Still include technical details in collapsible form.

---

# 49. Empty States

Watchlist:

```text
NOTHING IS BEING WATCHED.

Add a wallet or contract to keep it in the Eye.
```

No result:

```text
NO OBSERVABLE ACTIVITY FOUND.
```

---

# 50. Analytics

Track useful events:

```text
hero_cta_clicked
wallet_connect_started
wallet_connected
network_switch_started
observe_submitted
observe_succeeded
observe_failed
watch_added
launch_clicked
curve_clicked
github_clicked
showcase_clicked
```

Never log wallet-sensitive data unnecessarily.

If storing addresses for analytics, establish a clear reason and policy.

---

# 51. Security

Required:

- validate env,
- validate API input,
- rate-limit expensive endpoints,
- never expose service-role keys,
- CSP,
- safe external links,
- sanitize any user-provided display metadata,
- no arbitrary RPC URL from client without validation,
- simulation / clear transaction preview where possible,
- no blind signing prompts.

Wallet copy should always tell users what the action does.

---

# 52. SEO / Social

Homepage metadata:

```text
Title:
EoS — The Eye Sees the Chain

Description:
Observe wallets, contracts and on-chain signals through an immersive intelligence interface built for Robinhood Chain testnet.
```

OG image:

- black field,
- original EoS eye,
- tiny ember glow,
- large EoS mark,
- “THE EYE SEES THE CHAIN.”

Avoid screenshot collage.

---

# 53. Testing Stack

```text
Vitest
Testing Library
Playwright
```

Tests:

### Unit
- formatters,
- validation,
- chain mapping,
- signal rules.

### Component
- observe form,
- wallet states,
- transaction status.

### E2E
- homepage loads,
- connect UI opens,
- observe valid address,
- invalid address,
- wrong network state,
- result render,
- launch link.

### Visual
Use Playwright screenshots for:

```text
1440x900
1280x800
768x1024
390x844
```

---

# 54. Performance Test Matrix

Devices:

```text
Desktop high-end
Desktop integrated graphics
iPhone-class mobile
Midrange Android
Reduced motion
Low power mode where possible
```

Test:

- initial load,
- hero after hydration,
- scroll,
- tab hidden/resume,
- route navigation,
- wallet modal,
- observe result.

---

# 55. Quality Modes

Auto:

```text
HIGH
MEDIUM
LOW
STATIC
```

Detection inputs:

- mobile,
- devicePixelRatio,
- WebGL availability,
- frame time sample,
- prefers-reduced-motion.

Example:

### HIGH
shader 60fps target

### MEDIUM
reduced steps / DPR

### LOW
minimal shader / 30fps atmosphere

### STATIC
poster image + CSS glow

Never deny content based on GPU.

---

# 56. Design Rules for AI Coding Agents

The agent must:

1. read this blueprint before implementing,
2. preserve the design tokens,
3. avoid adding dependencies without reason,
4. avoid replacing custom EoS components with generic templates,
5. use server components by default,
6. mark client boundaries narrowly,
7. isolate WebGL,
8. keep animations optional,
9. maintain reduced-motion behavior,
10. run lint/typecheck/tests after meaningful changes.

The agent must not:

- add a purple/blue generic gradient,
- add random floating crypto coins,
- add fake metrics,
- add `any`,
- place secrets in client code,
- build giant components,
- create five animation libraries,
- convert the whole app to `"use client"`,
- duplicate shadcn primitives,
- use copyrighted LOTR movie assets.

---

# 57. Definition of Done

A feature is done only when:

```text
□ works
□ typed
□ loading state
□ empty state
□ error state
□ responsive
□ keyboard usable
□ reduced motion checked
□ no console error
□ no obvious layout shift
□ no secret leaked
□ tests added where meaningful
```

---

# 58. Launch Definition of Done

```text
□ Public EoS site deployed
□ HTTPS
□ Robinhood testnet wallet flow works
□ Observe flow uses real supported testnet data
□ vibe/vibe project/token launched
□ Bonding curve launch link available
□ Correct category chosen
□ Public social presence exists
□ Project showcase post submitted
□ README explains testing
□ GitHub repository usable
□ Mobile experience acceptable
□ OG/social card ready
□ No fake "live" data
```

---

# 59. Source / Inspiration References

Visual and component references:

- React Bits — https://reactbits.dev/
- ThreeUI — https://threeui.com/
- GSAP — https://gsap.com/
- shadcn/ui — https://ui.shadcn.com/
- Happy Hues — https://www.happyhues.co/

Infrastructure / framework:

- Next.js — https://nextjs.org/
- Vercel — https://vercel.com/
- Supabase — https://supabase.com/
- wagmi — https://wagmi.sh/
- viem — https://viem.sh/
- Foundry — https://getfoundry.sh/
- OpenZeppelin — https://openzeppelin.com/

Testnet launch resources supplied by the vibe/vibe community:

- Robinhood Testnet Faucet — https://faucet.testnet.chain.robinhood.com/
- Add Robinhood Testnet Chain — https://faucet.testnet.chain.robinhood.com/add-chain
- vibe/vibe testnet — https://testnet.vibevibe.fun

---

# 60. Final Product Principle

Every time a new visual idea is proposed, ask:

> **Does this make EoS feel more like an intelligent Eye observing the chain?**

If yes, integrate it into the system.

If it is merely "cool", remove it.

The final result should feel like one authored product — not a gallery of components.
