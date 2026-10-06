"use client"

import { InfoIcon } from "lucide-react"

import { Panel, PanelHeader, PanelTitle } from "@/components/ui/panel"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { ObserveRequestError } from "../api/request-observation"
import { ACTIVITY_SAMPLE_NOTE } from "../constants"
import { useObservation } from "../hooks/use-observation"
import { ActivityTable } from "./activity-table"
import { CounterpartyMap } from "./counterparty-map"
import { MetricGrid } from "./metric-grid"
import { ObservationError, ObservationSkeleton } from "./observation-states"
import { RawPanel } from "./raw-panel"
import { RecordObservationPanel } from "./record-observation-panel"
import { SignalList } from "./signal-card"
import { TargetHeader } from "./target-header"
import { TokenTable } from "./token-table"

export function ObservationView({ address }: { address: `0x${string}` }) {
  const query = useObservation(address)

  if (query.isPending) return <ObservationSkeleton />

  if (query.isError) {
    const error = query.error
    return (
      <ObservationError
        code={error instanceof ObserveRequestError ? error.code : "UNKNOWN"}
        detail={error.message}
        requestId={error instanceof ObserveRequestError ? error.requestId : undefined}
        onRetry={() => void query.refetch()}
      />
    )
  }

  const observation = query.data
  const { activity, signals } = observation

  return (
    <div className="space-y-8">
      <TargetHeader
        observation={observation}
        onRefresh={() => void query.refetch()}
        refreshing={query.isFetching}
      />

      {observation.explorer.status === "unavailable" ? (
        <p
          role="status"
          className="flex items-start gap-2 rounded-md border border-warn/40 bg-warn/5 p-3 text-sm text-warn"
        >
          <InfoIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          The explorer index did not respond. Balance, nonce and code are still live from the RPC;
          activity, tokens and activity-based signals are missing from this observation.
        </p>
      ) : null}

      <MetricGrid observation={observation} />

      <Tabs defaultValue="overview">
        <TabsList aria-label="Observation sections">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="activity">
            Activity{activity ? ` · ${activity.sampleSize}` : ""}
          </TabsTrigger>
          <TabsTrigger value="tokens">
            Tokens{observation.tokens ? ` · ${observation.tokens.length}` : ""}
          </TabsTrigger>
          <TabsTrigger value="signals">Signals · {signals.length}</TabsTrigger>
          <TabsTrigger value="raw">Raw</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-8">
          {activity ? (
            <CounterpartyMap target={observation.target} items={activity.items} />
          ) : null}
          <section aria-labelledby="overview-signals" className="space-y-3">
            <h2 id="overview-signals" className="eos-label text-bone">
              Signals
            </h2>
            <SignalList signals={signals} limit={4} />
          </section>
          <section aria-labelledby="overview-activity" className="space-y-3">
            <h2 id="overview-activity" className="eos-label text-bone">
              Recent activity
            </h2>
            {activity ? <ActivityTable items={activity.items} limit={6} /> : <ExplorerMissing />}
          </section>
          <RecordObservationPanel observation={observation} />
        </TabsContent>

        <TabsContent value="activity" className="space-y-3">
          {activity ? (
            <>
              <p className="text-xs text-bone-muted">{ACTIVITY_SAMPLE_NOTE}</p>
              <ActivityTable items={activity.items} />
            </>
          ) : (
            <ExplorerMissing />
          )}
        </TabsContent>

        <TabsContent value="tokens">
          <TokenTable tokens={observation.tokens} />
        </TabsContent>

        <TabsContent value="signals" className="space-y-4">
          <Panel variant="signal" padding="sm">
            <PanelHeader className="mb-2 border-0 pb-0">
              <PanelTitle>How signals work</PanelTitle>
            </PanelHeader>
            <p className="text-sm text-bone-muted">
              Signals come from deterministic rules applied to the facts above. Each lists the
              evidence that triggered it. They describe observable behaviour, never intent.{" "}
              {ACTIVITY_SAMPLE_NOTE}
            </p>
          </Panel>
          <SignalList signals={signals} />
        </TabsContent>

        <TabsContent value="raw">
          <RawPanel observation={observation} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function ExplorerMissing() {
  return (
    <p className="text-sm text-bone-muted">
      Activity is unavailable because the explorer did not respond.
    </p>
  )
}
