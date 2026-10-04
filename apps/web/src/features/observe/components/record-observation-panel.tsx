"use client"

import { Loader2Icon, RotateCcwIcon } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import {
  useConnection,
  useReadContract,
  useSimulateContract,
  useSwitchChain,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Panel, PanelHeader, PanelTitle } from "@/components/ui/panel"
import { Address } from "@/components/web3/address"
import { ConnectDialog } from "@/components/web3/connect-dialog"
import { TransactionStatus, type TransactionPhase } from "@/components/web3/transaction-status"
import { isSupportedChainId, NETWORK_LABEL, supportedChainId } from "@/lib/chain/chains"
import { eosRegistry } from "@/lib/contracts/eos-registry"
import { errorCopy } from "@/lib/errors/app-error"
import { classifyWalletError, type WalletErrorInfo } from "@/lib/errors/wallet-error"
import { eyeState } from "@/lib/eye/eye-state"

import type { Observation } from "../schemas/observation"

/**
 * Optional write: commit this observation's report hash to EoSRegistry. Before signing the
 * user sees action, network, contract, parameters and effect (AGENTS.md · Wallet safety).
 */
export function RecordObservationPanel({ observation }: { observation: Observation }) {
  const registry = eosRegistry.address

  return (
    <Panel variant="launch" padding="md" aria-labelledby="record-title">
      <PanelHeader>
        <PanelTitle id="record-title">Record on-chain</PanelTitle>
        <Badge tone={registry ? "ember" : "neutral"}>
          {registry ? "EoSRegistry" : "Not deployed"}
        </Badge>
      </PanelHeader>
      {registry ? (
        <RecordFlow observation={observation} registry={registry} />
      ) : (
        <p className="text-sm leading-relaxed text-bone-muted">
          The EoSRegistry contract has not been deployed to {NETWORK_LABEL} for this build, so
          on-chain recording is disabled. Observation data above is still read live from the chain.
        </p>
      )}
    </Panel>
  )
}

function RecordFlow({
  observation,
  registry,
}: {
  observation: Observation
  registry: `0x${string}`
}) {
  const [connectOpen, setConnectOpen] = useState(false)
  const connection = useConnection()
  const switchChain = useSwitchChain()
  const onRightChain = connection.isConnected && isSupportedChainId(connection.chainId)

  const args = [
    observation.target,
    observation.report.hash,
    observation.signals.length,
    observation.report.maxSeverity,
  ] as const

  const recordCount = useReadContract({
    address: registry,
    abi: eosRegistry.abi,
    functionName: "targetObservationCount",
    args: [observation.target],
    chainId: supportedChainId,
  })

  const simulation = useSimulateContract({
    address: registry,
    abi: eosRegistry.abi,
    functionName: "recordObservation",
    args,
    chainId: supportedChainId,
    account: connection.address,
    query: { enabled: onRightChain },
  })

  const write = useWriteContract()
  const receipt = useWaitForTransactionReceipt({ hash: write.data, chainId: supportedChainId })

  const failure: (WalletErrorInfo & { at: "signing" | "confirming" }) | null = write.error
    ? { ...classifyWalletError(write.error), at: "signing" }
    : receipt.data?.status === "reverted"
      ? { code: "TX_REVERTED", detail: "Receipt status: reverted", at: "confirming" }
      : receipt.error
        ? { ...classifyWalletError(receipt.error), at: "confirming" }
        : null

  const phase: TransactionPhase = failure
    ? "failed"
    : receipt.data?.status === "success"
      ? "confirmed"
      : write.data
        ? "confirming"
        : write.isPending
          ? "signing"
          : "ready"

  // Eye + toast side effects, fired once per phase transition.
  const lastPhase = useRef<TransactionPhase>("ready")
  const { refetch: refetchCount } = recordCount
  useEffect(() => {
    if (lastPhase.current === phase) return
    lastPhase.current = phase
    if (phase === "signing" || phase === "confirming") eyeState.set("pending")
    if (phase === "confirmed") {
      eyeState.set("confirmed")
      toast.success("TRANSACTION CONFIRMED", {
        description: "Observation recorded in EoSRegistry.",
      })
      void refetchCount()
    }
    if (phase === "failed") eyeState.set("error")
  }, [phase, refetchCount])

  const busy = phase === "signing" || phase === "confirming"

  return (
    <div className="space-y-5">
      <p className="text-sm leading-relaxed text-bone-muted">
        Append a public, permanent record that you observed this target. Only the report hash is
        stored; anyone can recompute it from the canonical report in the Raw tab.
        {recordCount.data !== undefined ? (
          <span className="mt-1 block text-bone">
            Recorded {recordCount.data.toString()} time{recordCount.data === 1n ? "" : "s"} on-chain
            so far.
          </span>
        ) : null}
      </p>

      <dl className="divide-y divide-iron/70 rounded-md border border-iron bg-void/60 text-sm">
        <PreviewRow label="Action">
          <span className="font-mono">recordObservation</span>
        </PreviewRow>
        <PreviewRow label="Network">
          {NETWORK_LABEL}{" "}
          <span className="font-mono text-bone-muted">· chain {supportedChainId}</span>
        </PreviewRow>
        <PreviewRow label="Contract">
          <Address value={registry} />
        </PreviewRow>
        <PreviewRow label="Target">
          <Address value={observation.target} />
        </PreviewRow>
        <PreviewRow label="Report hash">
          <span className="font-mono text-xs break-all">{observation.report.hash}</span>
        </PreviewRow>
        <PreviewRow label="Signals / max severity">
          <span className="font-mono">
            {observation.signals.length} / {observation.report.maxSeverity}
          </span>
        </PreviewRow>
        <PreviewRow label="Effect">
          Adds one entry to the registry and emits ObservationRecorded. Moves no funds; costs a
          small testnet gas fee.
        </PreviewRow>
      </dl>

      {phase !== "ready" ? (
        <TransactionStatus
          phase={phase}
          hash={write.data}
          failedAt={failure?.at === "confirming" ? "confirming" : "signing"}
        />
      ) : null}

      {failure ? (
        <div
          role="alert"
          className="rounded-md border border-blood/70 bg-blood-deep/30 p-4 text-sm"
        >
          <p className="font-mono text-xs tracking-[0.18em] text-bone uppercase">
            {errorCopy[failure.code].title}
          </p>
          <p className="mt-1 text-bone-muted">{errorCopy[failure.code].description}</p>
          <details className="mt-2 text-xs text-bone-muted">
            <summary className="cursor-pointer">Technical details</summary>
            <p className="mt-1 font-mono break-all">{failure.detail}</p>
          </details>
        </div>
      ) : null}

      {simulation.error && onRightChain && phase === "ready" ? (
        <p role="alert" className="text-sm text-warn">
          Simulation failed: {classifyWalletError(simulation.error).detail}. The transaction would
          likely revert, so it is not offered for signing.
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        {!connection.isConnected ? (
          <>
            <Button variant="molten" onClick={() => setConnectOpen(true)}>
              Connect wallet to record
            </Button>
            <ConnectDialog open={connectOpen} onOpenChange={setConnectOpen} />
          </>
        ) : !onRightChain ? (
          <Button
            variant="danger"
            disabled={switchChain.isPending}
            onClick={() => switchChain.mutate({ chainId: supportedChainId })}
          >
            {switchChain.isPending ? (
              <Loader2Icon className="animate-spin" aria-hidden="true" />
            ) : null}
            Switch to {NETWORK_LABEL}
          </Button>
        ) : phase === "failed" || phase === "confirmed" ? (
          <Button
            variant="outline"
            onClick={() => {
              write.reset()
              eyeState.set("result")
            }}
          >
            <RotateCcwIcon aria-hidden="true" />
            {phase === "failed" ? "Retry" : "Record again"}
          </Button>
        ) : (
          <Button
            variant="ember"
            disabled={busy || !simulation.data}
            onClick={() => simulation.data && write.mutate(simulation.data.request)}
          >
            {busy || simulation.isFetching ? (
              <Loader2Icon className="animate-spin" aria-hidden="true" />
            ) : null}
            {phase === "signing"
              ? "Confirm in wallet"
              : phase === "confirming"
                ? "Confirming"
                : simulation.isFetching
                  ? "Simulating"
                  : "Record observation"}
          </Button>
        )}
      </div>
    </div>
  )
}

function PreviewRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 px-4 py-2.5 sm:grid-cols-[11rem_1fr] sm:gap-4">
      <dt className="eos-label pt-0.5">{label}</dt>
      <dd className="min-w-0 text-bone">{children}</dd>
    </div>
  )
}
