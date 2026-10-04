import { describe, expect, it } from "vitest"

import type { ExplorerTransaction } from "@/server/observe/explorer-schemas"
import {
  normalizeTokenBalances,
  normalizeTransactions,
  summarizeActivity,
} from "@/server/observe/normalize"

const target = "0x1111111111111111111111111111111111111111" as const
const other = "0x2222222222222222222222222222222222222222"

const raw = (overrides: Partial<ExplorerTransaction>): ExplorerTransaction => ({
  hash: "0xaa",
  timestamp: "2026-10-04T10:00:00Z",
  block_number: 1,
  from: { hash: target, is_contract: false },
  to: { hash: other, is_contract: true, name: "Router" },
  value: "5",
  method: "swap",
  status: "ok",
  created_contract: null,
  ...overrides,
})

describe("explorer normalization", () => {
  it("derives direction and counterparty relative to the target", () => {
    const [out, inbound, self] = normalizeTransactions(target, [
      raw({ hash: "0x01" }),
      raw({ hash: "0x02", from: { hash: other }, to: { hash: target } }),
      raw({ hash: "0x03", to: { hash: target } }),
    ])
    expect(out).toMatchObject({
      direction: "out",
      counterpartyName: "Router",
      counterpartyIsContract: true,
    })
    expect(inbound).toMatchObject({ direction: "in" })
    expect(inbound?.counterparty?.toLowerCase()).toBe(other)
    expect(self).toMatchObject({ direction: "self", counterparty: null })
  })

  it("maps explorer status and guards malformed values", () => {
    const [failed, pending] = normalizeTransactions(target, [
      raw({ status: "error", value: "not-a-number" }),
      raw({ status: null }),
    ])
    expect(failed).toMatchObject({ status: "failed", valueWei: "0" })
    expect(pending?.status).toBe("pending")
  })

  it("summarizes the sample", () => {
    const items = normalizeTransactions(target, [
      raw({ hash: "0x01", timestamp: "2026-10-04T10:00:00Z" }),
      raw({ hash: "0x02", timestamp: "2026-10-04T09:00:00Z" }),
    ])
    expect(summarizeActivity(items)).toMatchObject({
      sampleSize: 2,
      counterparties: 1,
      contractsInteracted: 1,
      firstSeenInSample: "2026-10-04T09:00:00Z",
      lastSeenInSample: "2026-10-04T10:00:00Z",
    })
  })

  it("accepts both address_hash and legacy address token fields", () => {
    const tokens = normalizeTokenBalances([
      {
        token: { address_hash: other, name: "A", symbol: "A", decimals: "6", type: "ERC-20" },
        value: "1",
      },
      {
        token: { address: target, name: null, symbol: null, decimals: null, type: "ERC-721" },
        value: null,
      },
    ])
    expect(tokens).toHaveLength(2)
    expect(tokens[0]).toMatchObject({ decimals: 6, balance: "1" })
    expect(tokens[1]).toMatchObject({ decimals: null, balance: "0" })
  })
})
