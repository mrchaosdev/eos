import { Address } from "@/components/web3/address"
import { formatTokenAmount } from "@/lib/format/units"

import type { TokenHolding } from "../schemas/observation"

export function TokenTable({ tokens }: { tokens: TokenHolding[] | null }) {
  if (tokens === null) {
    return (
      <p className="text-sm text-bone-muted">
        Token balances are unavailable because the explorer did not respond.
      </p>
    )
  }
  if (tokens.length === 0) {
    return (
      <div className="rounded-[12px] border border-dashed border-iron p-6">
        <p className="font-mono text-xs tracking-[0.18em] text-bone uppercase">
          No token holdings indexed.
        </p>
      </div>
    )
  }
  return (
    <div className="eos-scrollbar overflow-x-auto rounded-[12px] border border-iron">
      <table className="w-full min-w-[560px] text-left text-sm">
        <caption className="sr-only">Token balances reported by the explorer</caption>
        <thead className="border-b border-iron bg-ash/60">
          <tr className="eos-label">
            <th scope="col" className="px-4 py-3 font-normal">
              Token
            </th>
            <th scope="col" className="px-4 py-3 font-normal">
              Contract
            </th>
            <th scope="col" className="px-4 py-3 font-normal">
              Standard
            </th>
            <th scope="col" className="px-4 py-3 text-right font-normal">
              Balance
            </th>
          </tr>
        </thead>
        <tbody>
          {tokens.map((token) => (
            <tr
              key={token.address}
              className="border-b border-iron/60 last:border-0 hover:bg-ash/50"
            >
              <td className="px-4 py-3.5">
                <span className="text-bone">{token.name ?? "Unnamed token"}</span>
                {token.symbol ? (
                  <span className="ml-2 font-mono text-xs text-bone-muted">{token.symbol}</span>
                ) : null}
              </td>
              <td className="px-4 py-3.5">
                <Address value={token.address} copy={false} />
              </td>
              <td className="px-4 py-3.5 font-mono text-xs text-bone-muted">{token.type}</td>
              <td className="px-4 py-3.5 text-right font-mono text-[0.8125rem] text-bone tabular-nums">
                {token.decimals !== null
                  ? formatTokenAmount(token.balance, token.decimals)
                  : token.balance}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
