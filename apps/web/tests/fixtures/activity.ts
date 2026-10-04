import type { ActivityItem } from "@/features/observe/schemas/observation"

export const TARGET = "0x1111111111111111111111111111111111111111" as const
export const OTHER = "0x2222222222222222222222222222222222222222" as const
export const THIRD = "0x3333333333333333333333333333333333333333" as const

let counter = 0

/** Test-only builder for normalized activity rows. */
export function tx(overrides: Partial<ActivityItem> = {}): ActivityItem {
  counter += 1
  return {
    hash: `0x${counter.toString(16).padStart(64, "0")}`,
    timestamp: "2026-10-04T12:00:00.000Z",
    blockNumber: 1000 + counter,
    direction: "out",
    from: TARGET,
    to: OTHER,
    counterparty: OTHER,
    counterpartyName: null,
    counterpartyIsContract: false,
    valueWei: "0",
    method: null,
    status: "success",
    createdContract: null,
    ...overrides,
  }
}
