import { CopyButton } from "@/components/web3/copy-button"

import type { Observation } from "../schemas/observation"

/** Raw facts + the canonical report so anyone can recompute the on-chain report hash. */
export function RawPanel({ observation }: { observation: Observation }) {
  const json = JSON.stringify(observation, null, 2)
  return (
    <div className="space-y-5">
      <section>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="eos-label">Canonical report (v{observation.report.version})</h3>
          <CopyButton value={observation.report.canonical} label="Copy canonical report" />
        </div>
        <pre className="eos-scrollbar overflow-x-auto rounded-md border border-iron bg-void p-4 font-mono text-xs leading-relaxed text-bone">
          {observation.report.canonical}
        </pre>
        <p className="mt-2 font-mono text-xs break-all text-bone-muted">
          keccak256 → <span className="text-bone">{observation.report.hash}</span>
        </p>
      </section>
      <section>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="eos-label">Full observation payload</h3>
          <CopyButton value={json} label="Copy JSON" />
        </div>
        <pre className="eos-scrollbar max-h-[480px] overflow-auto rounded-md border border-iron bg-void p-4 font-mono text-xs leading-relaxed text-bone-muted">
          {json}
        </pre>
        <p className="mt-2 text-xs text-bone-muted">
          Sources: RPC <span className="font-mono">{observation.sources.rpc}</span> · explorer{" "}
          <span className="font-mono">{observation.sources.explorer}</span>
        </p>
      </section>
    </div>
  )
}
