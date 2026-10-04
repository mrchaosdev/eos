import { createConfig, http } from "wagmi"
import { injected } from "wagmi/connectors"

import { robinhoodTestnet } from "./chains"

// EIP-6963 discovery (on by default) surfaces every installed browser wallet as its own
// connector, so a single generic `injected()` fallback is enough here.
export const wagmiConfig = createConfig({
  chains: [robinhoodTestnet],
  connectors: [injected({ shimDisconnect: true })],
  transports: {
    [robinhoodTestnet.id]: http(robinhoodTestnet.rpcUrls.default.http[0], {
      timeout: 10_000,
      retryCount: 1,
    }),
  },
  ssr: true,
})

declare module "wagmi" {
  interface Register {
    config: typeof wagmiConfig
  }
}
