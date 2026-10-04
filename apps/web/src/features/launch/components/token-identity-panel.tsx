import { Badge } from "@/components/ui/badge"
import { Panel, PanelHeader, PanelTitle } from "@/components/ui/panel"
import { Address } from "@/components/web3/address"
import { NETWORK_LABEL } from "@/lib/chain/chains"
import { formatTokenAmount } from "@/lib/format/units"
import { readTokenIdentity } from "@/server/launch/token-reader"

import { launchConfig, stageCopy } from "../launch-config"

/** Server component: reads the configured token from the RPC at request time. */
export async function TokenIdentityPanel() {
  const { tokenAddress, stage } = launchConfig
  const token = tokenAddress ? await readTokenIdentity(tokenAddress) : null

  return (
    <Panel variant="launch" aria-labelledby="token-title">
      <PanelHeader>
        <PanelTitle id="token-title">Token identity</PanelTitle>
        <Badge tone={stage === "pre-launch" ? "neutral" : "ember"}>{stageCopy[stage].label}</Badge>
      </PanelHeader>
      <p className="text-sm text-bone-muted">{stageCopy[stage].description}</p>

      <dl className="mt-5 divide-y divide-iron/70 text-sm">
        <Row label="Project">{launchConfig.project}</Row>
        <Row label="Category">{launchConfig.category}</Row>
        <Row label="Network">{NETWORK_LABEL} · 46630</Row>
        {tokenAddress ? (
          <>
            <Row label="Token contract">
              <Address value={tokenAddress} />
            </Row>
            {token ? (
              <>
                <Row label="Name / symbol">
                  {token.name} · <span className="font-mono">{token.symbol}</span>
                </Row>
                <Row label="Total supply">
                  <span className="font-mono tabular-nums">
                    {formatTokenAmount(token.totalSupply, token.decimals, 2)} {token.symbol}
                  </span>
                </Row>
                <Row label="Read at block">
                  <span className="font-mono">{token.blockNumber}</span>{" "}
                  <span className="text-bone-muted">· RPC</span>
                </Row>
              </>
            ) : (
              <Row label="On-chain read">
                <span className="text-warn">
                  Could not read ERC-20 metadata from the RPC right now.
                </span>
              </Row>
            )}
          </>
        ) : (
          <Row label="Token contract">
            <span className="text-bone-muted">
              Not created yet — shown here once it exists on-chain.
            </span>
          </Row>
        )}
      </dl>
    </Panel>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 py-2.5 sm:grid-cols-[10rem_1fr] sm:gap-4">
      <dt className="eos-label pt-0.5">{label}</dt>
      <dd className="min-w-0 text-bone">{children}</dd>
    </div>
  )
}
