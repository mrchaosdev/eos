import { z } from "zod"

// Every NEXT_PUBLIC_* value is referenced statically so Next.js can inline it into the
// client bundle. Only public, non-secret configuration belongs here.
const optionalUrl = z
  .string()
  .trim()
  .transform((v) => (v === "" ? undefined : v))
  .pipe(z.url().optional())
  .optional()

const optionalAddress = z
  .string()
  .trim()
  .transform((v) => (v === "" ? undefined : v))
  .pipe(
    z
      .string()
      .regex(/^0x[a-fA-F0-9]{40}$/, "must be a 0x-prefixed 20-byte address")
      .optional(),
  )
  .optional()

const publicEnvSchema = z.object({
  appUrl: z.url().default("http://localhost:3000"),
  rpcUrl: z.url().default("https://rpc.testnet.chain.robinhood.com/rpc"),
  explorerUrl: z.url().default("https://explorer.testnet.chain.robinhood.com"),
  vibevibeUrl: z.url().default("https://testnet.vibevibe.fun"),
  vibevibeProjectUrl: optionalUrl,
  tokenAddress: optionalAddress,
  githubUrl: optionalUrl,
  xUrl: optionalUrl,
  showcaseUrl: optionalUrl,
})

const emptyToUndefined = (v: string | undefined) => (v === "" ? undefined : v)

export const publicEnv = publicEnvSchema.parse({
  appUrl: emptyToUndefined(process.env.NEXT_PUBLIC_APP_URL),
  rpcUrl: emptyToUndefined(process.env.NEXT_PUBLIC_ROBINHOOD_TESTNET_RPC_URL),
  explorerUrl: emptyToUndefined(process.env.NEXT_PUBLIC_EXPLORER_URL),
  vibevibeUrl: emptyToUndefined(process.env.NEXT_PUBLIC_VIBEVIBE_URL),
  vibevibeProjectUrl: process.env.NEXT_PUBLIC_VIBEVIBE_PROJECT_URL,
  tokenAddress: process.env.NEXT_PUBLIC_EOS_TOKEN_ADDRESS,
  githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL,
  xUrl: process.env.NEXT_PUBLIC_X_URL,
  showcaseUrl: process.env.NEXT_PUBLIC_SHOWCASE_URL,
})

export type PublicEnv = typeof publicEnv
