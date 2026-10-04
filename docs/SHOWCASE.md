# Project showcase post (template)

Replace the `<…>` placeholders and paste the text into **project-showcase**. Attach two or three screenshots: the hero, an observation result and the Signals tab.

---

**EoS: The Eye Sees the Chain** 👁‍🗨
Category: **Vibecoded / Product** · Robinhood Chain testnet

EoS is an immersive on-chain observation interface for Robinhood Chain testnet. Paste any wallet or contract and the Eye returns a structured observation: live state, recent activity, token holdings and evidence-backed signals. You can then record that observation on-chain.

**Try it:** <APP_URL>
**Curve:** <VIBEVIBE_PROJECT_URL>
**Code:** <GITHUB_URL> · **X:** <X_URL>

**What's real**
• Balance, nonce and bytecode are read live from the Robinhood testnet RPC, pinned to one block
• Activity, tokens and verification come from the Robinhood explorer API, and every metric is tagged with its source
• 12 deterministic signals (burst activity, large transfers, repeated counterparties, contract creation, proxies…), each listing its evidence
• Each observation gets a canonical report and keccak256 hash, which you can record in the `EoSRegistry` contract on testnet (simulated before signing, with the full tx preview)
• Wallet connect with wrong-network handling, a local watchlist and a launch control room

**How to test (2 min)**
1. Open the app → **Open the Eye** → click "Wrapped ETH"
2. Check the Signals and Raw tabs
3. Connect a wallet with testnet ETH → **Record observation**

**Known limitations:** activity metrics use the latest 50 indexed transactions, and the watchlist is stored per browser.

Built with Next.js 16, wagmi/viem, GSAP, an original WebGL Eye shader and Foundry.
