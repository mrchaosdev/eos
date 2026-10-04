import type { NextConfig } from "next"

const isDev = process.env.NODE_ENV !== "production"

const rpcOrigin = originOf(
  process.env.NEXT_PUBLIC_ROBINHOOD_TESTNET_RPC_URL ??
    "https://rpc.testnet.chain.robinhood.com/rpc",
)
const explorerOrigin = originOf(
  process.env.NEXT_PUBLIC_EXPLORER_URL ?? "https://explorer.testnet.chain.robinhood.com",
)

// Wallet extensions inject through content scripts, which CSP does not block. The browser
// only talks to our own API, the public RPC (wagmi reads/writes) and the explorer.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' ${rpcOrigin} ${explorerOrigin}${isDev ? " ws: wss:" : ""}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ")

const nextConfig: NextConfig = {
  poweredByHeader: false,
  transpilePackages: ["@eos/contracts"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
        ],
      },
    ]
  },
}

function originOf(url: string): string {
  try {
    return new URL(url).origin
  } catch {
    return ""
  }
}

export default nextConfig
