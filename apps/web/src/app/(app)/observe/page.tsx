import type { Metadata } from "next"
import { Suspense } from "react"

import {
  ContractInsights,
  ContractInsightsSkeleton,
} from "@/features/dashboard/components/contract-insights"
import { DashboardHero } from "@/features/dashboard/components/dashboard-hero"
import {
  NetworkActivity,
  NetworkActivitySkeleton,
} from "@/features/dashboard/components/network-activity"
import {
  NetworkMetrics,
  NetworkMetricsSkeleton,
} from "@/features/dashboard/components/network-metrics"
import {
  NetworkSignals,
  NetworkSignalsSkeleton,
} from "@/features/dashboard/components/network-signals"
import { ObserveConsole } from "@/features/dashboard/components/observe-console"

export const metadata: Metadata = {
  title: "Observe",
  description: "Observe any Robinhood Chain testnet wallet or contract.",
}

// Network cards, signals and recent activity are live; re-render at most every 30s.
export const revalidate = 30

/**
 * The dashboard (assets/ui/eos-dashboard-showcase.png): banner, the observe control, live
 * network figures, then signals · contract insights · recent activity.
 */
export default function ObservePage() {
  return (
    <div className="space-y-5">
      <DashboardHero />
      <ObserveConsole />
      <Suspense fallback={<NetworkMetricsSkeleton />}>
        <NetworkMetrics />
      </Suspense>
      <div className="grid gap-5 lg:grid-cols-2 2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_minmax(0,1.35fr)]">
        <Suspense fallback={<NetworkSignalsSkeleton />}>
          <NetworkSignals />
        </Suspense>
        <Suspense fallback={<ContractInsightsSkeleton />}>
          <ContractInsights />
        </Suspense>
        <div className="lg:col-span-2 2xl:col-span-1">
          <Suspense fallback={<NetworkActivitySkeleton />}>
            <NetworkActivity />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
