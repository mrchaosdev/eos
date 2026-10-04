import { formatEther } from "viem"

import type { ActivityItem, Evidence, Observation, Signal } from "../schemas/observation"
import { severityRank, signalRules, signalThresholds, type SignalRuleId } from "./catalog"

export type SignalInput = {
  kind: Observation["kind"]
  chain: {
    nativeBalanceWei: bigint
    nonce: number
    bytecodeSize: number
    isDelegated: boolean
  }
  explorer: Pick<Observation["explorer"], "status" | "isVerified" | "isScam" | "proxyType">
  /** Most-recent-first transactions, or null when the explorer was unavailable. */
  activity: ActivityItem[] | null
  now: number
}

type Detector = (input: SignalInput) => Omit<Signal, "id" | "rule" | "severity" | "title"> | null

const H24 = 24 * 3600 * 1000

/**
 * Deterministic rule engine. Every signal carries the evidence that triggered it; nothing
 * here claims intent ("malicious"), only observable facts.
 */
const detectors: Record<SignalRuleId, Detector> = {
  EXPLORER_FLAG: ({ explorer }) =>
    explorer.isScam
      ? {
          explanation:
            "The explorer's public reputation system flags this address. EoS did not make this determination; verify independently before interacting.",
          evidence: [{ label: "Explorer reputation", value: "scam", kind: "text" }],
        }
      : null,

  UNUSUAL_BURST: ({ activity }) => {
    const times = timestamps(activity).sort((a, b) => a.time - b.time)
    const windowMs = signalThresholds.burstWindowSeconds * 1000
    let best: { count: number; start: (typeof times)[number] } | null = null
    let j = 0
    for (let i = 0; i < times.length; i++) {
      while (j < times.length && times[j]!.time - times[i]!.time <= windowMs) j++
      const count = j - i
      if (count >= signalThresholds.burstCount && (!best || count > best.count)) {
        best = { count, start: times[i]! }
      }
    }
    if (!best) return null
    return {
      explanation: `${best.count} transactions landed within ${signalThresholds.burstWindowSeconds} seconds. Bursts often indicate scripted activity or batch operations.`,
      evidence: [
        { label: "Transactions in window", value: String(best.count), kind: "text" },
        { label: "Window start", value: new Date(best.start.time).toISOString(), kind: "text" },
        { label: "First transaction", value: best.start.hash, kind: "tx" },
      ],
    }
  },

  LARGE_TRANSFER: ({ activity, chain }) => {
    if (!activity) return null
    const balance = chain.nativeBalanceWei
    const large = activity.filter((tx) => {
      const value = BigInt(tx.valueWei)
      if (value >= signalThresholds.largeTransferWei) return true
      return (
        balance > 0n && value >= signalThresholds.relativeTransferMinWei && value * 2n >= balance
      )
    })
    if (large.length === 0) return null
    const largest = large.reduce((a, b) => (BigInt(b.valueWei) > BigInt(a.valueWei) ? b : a))
    return {
      explanation: `${large.length} transfer${large.length > 1 ? "s" : ""} in the sample moved a large amount of native value relative to the 1 ETH threshold or the current balance.`,
      evidence: [
        {
          label: "Largest value",
          value: `${formatEther(BigInt(largest.valueWei))} ETH`,
          kind: "text",
        },
        { label: "Direction", value: largest.direction, kind: "text" },
        { label: "Transaction", value: largest.hash, kind: "tx" },
      ],
    }
  },

  CONTRACT_CREATION: ({ activity }) => {
    const created = (activity ?? []).filter((tx) => tx.createdContract && tx.direction === "out")
    if (created.length === 0) return null
    return {
      explanation: `The target deployed ${created.length} contract${created.length > 1 ? "s" : ""} in the observed sample.`,
      evidence: created.slice(0, 3).flatMap<Evidence>((tx) => [
        { label: "Created contract", value: tx.createdContract!, kind: "address" },
        { label: "Deployment tx", value: tx.hash, kind: "tx" },
      ]),
    }
  },

  HIGH_ACTIVITY: ({ activity, chain, now }) => {
    const recent = timestamps(activity).filter((t) => now - t.time <= H24).length
    const byRecent = recent >= signalThresholds.highActivity24h
    const byNonce = chain.nonce >= signalThresholds.highActivityNonce
    if (!byRecent && !byNonce) return null
    const evidence: Evidence[] = []
    if (byRecent)
      evidence.push({
        label: "Transactions in last 24h (sample)",
        value: String(recent),
        kind: "text",
      })
    if (byNonce)
      evidence.push({
        label: "Transactions sent (nonce)",
        value: String(chain.nonce),
        kind: "text",
      })
    return {
      explanation: "This address is considerably more active than a typical testnet wallet.",
      evidence,
    }
  },

  REPEATED_INTERACTION: ({ activity }) => {
    const counts = new Map<string, number>()
    for (const tx of activity ?? []) {
      if (tx.counterparty) counts.set(tx.counterparty, (counts.get(tx.counterparty) ?? 0) + 1)
    }
    let top: [string, number] | null = null
    for (const entry of counts) if (!top || entry[1] > top[1]) top = entry
    if (!top || top[1] < signalThresholds.repeatedInteraction) return null
    return {
      explanation: `${top[1]} of the sampled transactions involve the same counterparty.`,
      evidence: [
        { label: "Counterparty", value: top[0], kind: "address" },
        { label: "Interactions", value: String(top[1]), kind: "text" },
      ],
    }
  },

  FAILED_TRANSACTIONS: ({ activity }) => {
    const failed = (activity ?? []).filter((tx) => tx.status === "failed")
    if (failed.length < signalThresholds.failedTransactions) return null
    return {
      explanation: `${failed.length} transactions in the sample reverted. Repeated failures can indicate misconfigured scripts or contracts rejecting calls.`,
      evidence: [
        { label: "Failed transactions", value: String(failed.length), kind: "text" },
        { label: "Most recent failure", value: failed[0]!.hash, kind: "tx" },
      ],
    }
  },

  UNVERIFIED_CONTRACT: ({ kind, explorer }) =>
    kind === "contract" && explorer.status === "ok" && explorer.isVerified === false
      ? {
          explanation:
            "The contract's source code is not verified on the explorer, so its behaviour cannot be read from published source.",
          evidence: [{ label: "Explorer verification", value: "not verified", kind: "text" }],
        }
      : null,

  NEW_COUNTERPARTY: ({ activity }) => {
    if (!activity || activity.length < signalThresholds.newCounterpartyMinSample) return null
    const [latest, ...rest] = activity
    if (!latest?.counterparty) return null
    if (rest.some((tx) => tx.counterparty === latest.counterparty)) return null
    return {
      explanation:
        "The most recent transaction is with a counterparty not seen elsewhere in the sample.",
      evidence: [
        { label: "Counterparty", value: latest.counterparty, kind: "address" },
        { label: "Transaction", value: latest.hash, kind: "tx" },
      ],
    }
  },

  PROXY_CONTRACT: ({ explorer }) =>
    explorer.proxyType
      ? {
          explanation:
            "Calls are forwarded to an implementation contract. The implementation can change if the proxy is upgradeable.",
          evidence: [{ label: "Proxy type", value: explorer.proxyType, kind: "text" }],
        }
      : null,

  DELEGATED_ACCOUNT: ({ chain }) =>
    chain.isDelegated
      ? {
          explanation:
            "This externally owned account has delegated execution to a contract via EIP-7702.",
          evidence: [{ label: "Code size", value: `${chain.bytecodeSize} bytes`, kind: "text" }],
        }
      : null,

  NO_ACTIVITY: ({ chain, activity, explorer }) =>
    chain.nonce === 0 &&
    chain.bytecodeSize === 0 &&
    explorer.status === "ok" &&
    (activity?.length ?? 0) === 0
      ? {
          explanation: "The address has never sent a transaction and holds no code.",
          evidence: [{ label: "Transactions sent (nonce)", value: "0", kind: "text" }],
        }
      : null,
}

export function analyzeSignals(input: SignalInput): Signal[] {
  const signals: Signal[] = []
  for (const rule of Object.keys(detectors) as SignalRuleId[]) {
    const result = detectors[rule](input)
    if (!result) continue
    const def = signalRules[rule]
    signals.push({ id: rule, rule, severity: def.severity, title: def.title, ...result })
  }
  return signals.sort((a, b) => severityRank[b.severity] - severityRank[a.severity])
}

export function maxSeverityRank(signals: Signal[]): number {
  return signals.reduce((max, s) => Math.max(max, severityRank[s.severity]), 0)
}

function timestamps(activity: ActivityItem[] | null) {
  return (activity ?? []).flatMap((tx) =>
    tx.timestamp ? [{ time: new Date(tx.timestamp).getTime(), hash: tx.hash }] : [],
  )
}
