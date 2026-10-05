import { ArrowRightIcon, ArrowUpRightIcon, BadgeCheckIcon, FileCode2Icon } from "lucide-react"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CopyButton } from "@/components/web3/copy-button"
import { explorerHref } from "@/components/web3/explorer-link"
import { exampleTargets } from "@/features/observe/constants"
import { cn } from "@/lib/cn"
import { truncateAddress } from "@/lib/format/address"
import { formatUtc } from "@/lib/format/time"
import { readFeaturedContract } from "@/server/network/network-stats"

import { highlightSolidity, type SolidityTokenKind } from "../highlight-solidity"
import { DashboardPanel } from "./dashboard-panel"

const tokenClass: Record<SolidityTokenKind, string> = {
  plain: "text-bone/85",
  comment: "text-bone-muted/55 italic",
  keyword: "text-inferno",
  type: "text-molten",
  string: "text-ok",
  number: "text-info",
}

/** Shown in full is too much for a dashboard card; the rest is one click away. */
const MAX_LINES = 60

/** Verified source of a real testnet contract (the first example target), read from the explorer. */
export async function ContractInsights() {
  const featured = exampleTargets[0]
  const contract = await readFeaturedContract(featured.address, featured.label)
  const explorer = explorerHref({ address: featured.address })

  const action = (
    <a
      href={`${explorer}?tab=contract`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-xs text-bone-muted transition-colors hover:text-bone"
    >
      Explorer <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
    </a>
  )

  if (!contract) {
    return (
      <DashboardPanel title="Contract insights" action={action}>
        <p className="px-5 pb-5 text-sm text-bone-muted">
          The explorer did not return the verified source for {featured.label} right now.
        </p>
      </DashboardPanel>
    )
  }

  const lines = contract.sourceCode ? highlightSolidity(contract.sourceCode) : []
  const shown = lines.slice(0, MAX_LINES)

  return (
    <DashboardPanel
      title="Contract insights"
      meta={
        contract.verified ? (
          <Badge tone="ok">
            <BadgeCheckIcon className="size-3" aria-hidden="true" /> Verified
          </Badge>
        ) : (
          <Badge tone="neutral">Unverified</Badge>
        )
      }
      action={action}
    >
      <div className="px-5">
        <div className="flex items-start gap-3">
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-iron bg-void/60">
            <FileCode2Icon className="size-4.5 text-inferno" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-bone">
              {contract.label}
              {contract.name ? (
                <span className="ml-2 font-mono text-xs text-bone-muted">{contract.name}</span>
              ) : null}
            </p>
            <p className="mt-0.5 flex items-center gap-1 font-mono text-xs text-bone-muted">
              <span title={contract.address}>{truncateAddress(contract.address, 10, 8)}</span>
              <CopyButton value={contract.address} label="Copy contract address" />
            </p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <Badge tone="ember">Contract</Badge>
          {contract.language ? <Badge>{contract.language}</Badge> : null}
          {contract.compilerVersion ? (
            <Badge>{contract.compilerVersion.split("+")[0]}</Badge>
          ) : null}
          {contract.proxyType ? <Badge tone="info">Proxy · {contract.proxyType}</Badge> : null}
        </div>
      </div>

      <Tabs defaultValue="code" className="mt-3">
        <TabsList aria-label="Contract details" className="px-3">
          <TabsTrigger value="code">Code</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
        </TabsList>

        <TabsContent value="code" className="p-3 pt-3">
          {shown.length > 0 ? (
            <div className="relative rounded-[10px] border border-iron bg-void/70">
              <div className="flex items-center justify-between border-b border-iron/70 px-3 py-1.5">
                <span className="font-mono text-[0.6875rem] text-bone-muted">
                  {contract.filePath ?? "source.sol"}
                </span>
                <CopyButton value={contract.sourceCode ?? ""} label="Copy source code" />
              </div>
              <pre className="eos-scrollbar max-h-[264px] overflow-auto py-2 font-mono text-[0.75rem] leading-[1.6]">
                <code>
                  {shown.map((tokens, i) => (
                    <span key={i} className="flex">
                      <span
                        aria-hidden="true"
                        className="w-10 shrink-0 pr-3 text-right text-bone-muted/40 select-none"
                      >
                        {i + 1}
                      </span>
                      <span className="pr-4 whitespace-pre">
                        {tokens.map((t, j) => (
                          <span key={j} className={tokenClass[t.kind]}>
                            {t.text}
                          </span>
                        ))}
                        {tokens.length === 0 ? " " : null}
                      </span>
                    </span>
                  ))}
                </code>
              </pre>
              {lines.length > MAX_LINES ? (
                <p className="border-t border-iron/70 px-3 py-1.5 text-[0.6875rem] text-bone-muted">
                  Showing {MAX_LINES} of {lines.length} lines · full source on the explorer
                </p>
              ) : null}
            </div>
          ) : (
            <p className="p-2 text-sm text-bone-muted">
              No source code published for this contract.
            </p>
          )}
        </TabsContent>

        <TabsContent value="details" className="px-5 pt-4 pb-5">
          <dl className="space-y-2.5 text-sm">
            {[
              ["Language", contract.language],
              ["Compiler", contract.compilerVersion],
              ["Optimization", contract.optimization],
              ["EVM version", contract.evmVersion],
              ["License", contract.license],
              ["Verified", contract.verifiedAt ? formatUtc(contract.verifiedAt) : null],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between gap-3">
                <dt className="eos-label">{label}</dt>
                <dd
                  className={cn(
                    "truncate font-mono text-xs",
                    value ? "text-bone" : "text-bone-muted",
                  )}
                >
                  {value ?? "—"}
                </dd>
              </div>
            ))}
          </dl>
        </TabsContent>
      </Tabs>

      <div className="border-t border-iron/70 px-5 py-3">
        <Link
          href={`/observe/${contract.address}`}
          className="inline-flex items-center gap-1.5 text-xs text-bone-muted transition-colors hover:text-bone"
        >
          Observe this contract <ArrowRightIcon className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </DashboardPanel>
  )
}

export function ContractInsightsSkeleton() {
  return (
    <DashboardPanel title="Contract insights">
      <div className="space-y-3 px-5 pb-5" aria-busy="true">
        <Skeleton className="h-10 w-56" />
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-56 w-full" />
      </div>
    </DashboardPanel>
  )
}
