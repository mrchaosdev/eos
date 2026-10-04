import type { SignalSeverity } from "../schemas/observation"

/** Thresholds are exported so tests, UI copy and the engine never drift apart. */
export const signalThresholds = {
  burstCount: 5,
  burstWindowSeconds: 60,
  largeTransferWei: 10n ** 18n, // 1 ETH
  relativeTransferMinWei: 10n ** 16n, // 0.01 ETH
  highActivity24h: 25,
  highActivityNonce: 1_000,
  repeatedInteraction: 5,
  failedTransactions: 3,
  newCounterpartyMinSample: 5,
} as const

export type SignalRing = "activity" | "value" | "counterparties" | "code" | "reputation"

export type SignalRuleDefinition = {
  severity: SignalSeverity
  title: string
  ring: SignalRing
  /** What the rule measures, in plain language. */
  criterion: string
}

export const signalRules = {
  EXPLORER_FLAG: {
    severity: "high",
    title: "EXPLORER REPUTATION FLAG",
    ring: "reputation",
    criterion: "The Robinhood Chain explorer marks this address with a scam reputation.",
  },
  UNUSUAL_BURST: {
    severity: "medium",
    title: "UNUSUAL BURST",
    ring: "activity",
    criterion: `${signalThresholds.burstCount}+ transactions inside ${signalThresholds.burstWindowSeconds} seconds.`,
  },
  LARGE_TRANSFER: {
    severity: "medium",
    title: "LARGE TRANSFER",
    ring: "value",
    criterion:
      "A transfer of 1 ETH or more, or at least half of the current balance (min 0.01 ETH).",
  },
  CONTRACT_CREATION: {
    severity: "low",
    title: "CONTRACT CREATION",
    ring: "code",
    criterion: "The target deployed one or more contracts in the observed sample.",
  },
  HIGH_ACTIVITY: {
    severity: "low",
    title: "HIGH ACTIVITY",
    ring: "activity",
    criterion: `${signalThresholds.highActivity24h}+ transactions in the last 24h, or ${signalThresholds.highActivityNonce.toLocaleString("en-US")}+ sent in total.`,
  },
  REPEATED_INTERACTION: {
    severity: "low",
    title: "REPEATED INTERACTION",
    ring: "counterparties",
    criterion: `${signalThresholds.repeatedInteraction}+ transactions with the same counterparty.`,
  },
  FAILED_TRANSACTIONS: {
    severity: "low",
    title: "FAILED TRANSACTIONS",
    ring: "activity",
    criterion: `${signalThresholds.failedTransactions}+ reverted transactions in the observed sample.`,
  },
  UNVERIFIED_CONTRACT: {
    severity: "low",
    title: "UNVERIFIED CONTRACT",
    ring: "code",
    criterion: "Bytecode is deployed but the source is not verified on the explorer.",
  },
  NEW_COUNTERPARTY: {
    severity: "info",
    title: "NEW COUNTERPARTY",
    ring: "counterparties",
    criterion: "The most recent counterparty does not appear anywhere else in the sample.",
  },
  PROXY_CONTRACT: {
    severity: "info",
    title: "PROXY CONTRACT",
    ring: "code",
    criterion: "The explorer reports an upgradeable proxy pattern; logic lives elsewhere.",
  },
  DELEGATED_ACCOUNT: {
    severity: "info",
    title: "DELEGATED ACCOUNT",
    ring: "code",
    criterion: "This EOA carries EIP-7702 delegation code pointing to a contract.",
  },
  NO_ACTIVITY: {
    severity: "info",
    title: "NO OBSERVABLE ACTIVITY",
    ring: "activity",
    criterion: "No transactions sent, no code and no indexed history.",
  },
} as const satisfies Record<string, SignalRuleDefinition>

export type SignalRuleId = keyof typeof signalRules

export const signalRings: { id: SignalRing; label: string; description: string }[] = [
  { id: "activity", label: "ACTIVITY", description: "Rhythm and volume of transactions." },
  { id: "value", label: "VALUE", description: "How much native value moves, and how fast." },
  { id: "counterparties", label: "COUNTERPARTIES", description: "Who the target deals with." },
  { id: "code", label: "CODE", description: "What is deployed at, or by, the target." },
  { id: "reputation", label: "REPUTATION", description: "Labels published by the explorer." },
]

export const severityRank: Record<SignalSeverity, number> = {
  info: 0,
  low: 1,
  medium: 2,
  high: 3,
}
