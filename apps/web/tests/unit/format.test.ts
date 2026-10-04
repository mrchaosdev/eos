import { describe, expect, it } from "vitest"

import { truncateAddress } from "@/lib/format/address"
import { formatRelativeTime } from "@/lib/format/time"
import { formatBytes, formatNative, formatTokenAmount } from "@/lib/format/units"

describe("formatters", () => {
  it("truncates addresses without changing case", () => {
    expect(truncateAddress("0x33e4191705c386532ba27cBF171Db86919200B94")).toBe("0x33e4…0B94")
  })

  it("formats token amounts with grouping and trimmed fractions", () => {
    expect(formatTokenAmount("8479410628512111008465", 18)).toBe("8,479.4106")
    expect(formatTokenAmount("1000000", 6)).toBe("1")
    expect(formatTokenAmount(0n, 18)).toBe("0")
  })

  it("marks dust instead of rounding it to zero", () => {
    expect(formatTokenAmount("1", 18)).toBe("<0.0001")
  })

  it("formats native balances", () => {
    expect(formatNative(10n ** 18n)).toBe("1 ETH")
  })

  it("formats byte sizes", () => {
    expect(formatBytes(512)).toBe("512 B")
    expect(formatBytes(1730)).toBe("1.7 KB")
  })

  it("formats relative times", () => {
    const now = new Date("2026-10-04T12:00:00Z").getTime()
    expect(formatRelativeTime("2026-10-04T11:42:00Z", now)).toBe("18 min. ago")
  })
})
