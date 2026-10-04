import { keccak256, stringToBytes } from "viem"

import type { Observation, Signal } from "./schemas/observation"

export const REPORT_VERSION = 1 as const

export type ReportFacts = {
  target: `0x${string}`
  chainId: number
  kind: Observation["kind"]
  blockNumber: string
  nativeBalanceWei: string
  nonce: number
  bytecodeSize: number
  signals: Pick<Signal, "rule" | "severity">[]
}

/**
 * Canonical report = fixed key order, lowercase address, signals sorted by rule id.
 * Anyone holding the same chain facts can recompute the hash recorded in EoSRegistry.
 */
export function canonicalReport(facts: ReportFacts): string {
  return JSON.stringify({
    v: REPORT_VERSION,
    target: facts.target.toLowerCase(),
    chainId: facts.chainId,
    kind: facts.kind,
    block: facts.blockNumber,
    balance: facts.nativeBalanceWei,
    nonce: facts.nonce,
    codeSize: facts.bytecodeSize,
    signals: [...facts.signals]
      .sort((a, b) => a.rule.localeCompare(b.rule))
      .map((s) => `${s.rule}:${s.severity}`),
  })
}

export function hashReport(canonical: string): `0x${string}` {
  return keccak256(stringToBytes(canonical))
}
