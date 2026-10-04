import { formatUnits } from "viem"

const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 })
const grouped = new Intl.NumberFormat("en-US")

/**
 * Formats a base-unit integer string with sensible precision. Values are kept as strings
 * until display so large balances never lose precision through JS numbers.
 */
export function formatTokenAmount(raw: string | bigint, decimals: number, maxFraction = 4): string {
  const value = typeof raw === "bigint" ? raw : BigInt(raw)
  if (value === 0n) return "0"

  const full = formatUnits(value, decimals)
  const [whole = "0", fraction = ""] = full.split(".")

  if (whole.length > 9) return compact.format(Number(whole))

  const trimmed = fraction.slice(0, maxFraction).replace(/0+$/, "")
  const wholeGrouped = grouped.format(BigInt(whole))
  if (trimmed === "" && whole === "0") return `<0.${"0".repeat(maxFraction - 1)}1`
  return trimmed ? `${wholeGrouped}.${trimmed}` : wholeGrouped
}

export function formatNative(wei: string | bigint, symbol = "ETH"): string {
  return `${formatTokenAmount(wei, 18, 6)} ${symbol}`
}

export function formatCount(value: number | bigint | string): string {
  return grouped.format(typeof value === "string" ? BigInt(value) : value)
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  return `${(bytes / 1024).toFixed(1)} KB`
}
