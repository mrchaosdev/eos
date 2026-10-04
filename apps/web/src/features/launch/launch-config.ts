import { publicEnv } from "@/lib/env/public"

/**
 * vibe/vibe exposes no public API, so launch state is configuration the team sets after
 * each real step (blueprint §17: explicit outbound actions + user-confirmed state).
 */
export type LaunchStage = "pre-launch" | "token-live" | "on-curve"

const tokenAddress = publicEnv.tokenAddress as `0x${string}` | undefined
const projectUrl = publicEnv.vibevibeProjectUrl

export const launchConfig = {
  project: "EoS",
  category: "Vibecoded / Product",
  tagline: "The Eye sees the chain.",
  pitch:
    "EoS is an immersive on-chain observation interface built for Robinhood Chain testnet. Enter a wallet or contract, trace its activity, surface meaningful signals, and keep targets under watch.",
  stage: (tokenAddress && projectUrl
    ? "on-curve"
    : tokenAddress
      ? "token-live"
      : "pre-launch") as LaunchStage,
  tokenAddress,
  vibevibeUrl: publicEnv.vibevibeUrl,
  curveUrl: projectUrl ?? publicEnv.vibevibeUrl,
  hasProjectUrl: Boolean(projectUrl),
  links: {
    app: publicEnv.appUrl,
    github: publicEnv.githubUrl,
    x: publicEnv.xUrl,
    showcase: publicEnv.showcaseUrl,
  },
} as const

export const stageCopy: Record<LaunchStage, { label: string; description: string }> = {
  "pre-launch": {
    label: "Pre-launch",
    description:
      "The EoS token has not been created on vibe/vibe yet. The product is live; the curve comes next.",
  },
  "token-live": {
    label: "Token created",
    description:
      "The EoS token exists on Robinhood Chain testnet. Its vibe/vibe project page is being finalised.",
  },
  "on-curve": {
    label: "Live on the curve",
    description: "EoS is trading on its vibe/vibe bonding curve on Robinhood Chain testnet.",
  },
}
