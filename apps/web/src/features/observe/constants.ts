/**
 * Real Robinhood Chain testnet contracts, labelled with the names the explorer reports.
 * They exist so a first-time visitor can see a full observation in one click.
 */
export const exampleTargets = [
  { label: "Wrapped ETH", address: "0x33e4191705c386532ba27cBF171Db86919200B94" },
  { label: "USDC (testnet)", address: "0xbf4479C07Dc6fdc6dAa764A0ccA06969e894275F" },
  { label: "TSLA stock token", address: "0xC9f9c86933092BbbfFF3CCb4b105A4A94bf3Bd4E" },
] as const satisfies readonly { label: string; address: `0x${string}` }[]

export const ACTIVITY_SAMPLE_NOTE =
  "Activity metrics use the most recent page of indexed transactions (up to 50), not full history."
