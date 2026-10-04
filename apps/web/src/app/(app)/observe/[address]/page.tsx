import type { Metadata } from "next"
import Link from "next/link"

import { ObserveForm } from "@/features/observe/components/observe-form"
import { ObservationError } from "@/features/observe/components/observation-states"
import { ObservationView } from "@/features/observe/components/observation-view"
import { parseTargetAddress } from "@/features/observe/schemas/observe-input"
import { truncateAddress } from "@/lib/format/address"

export async function generateMetadata(props: PageProps<"/observe/[address]">): Promise<Metadata> {
  const { address } = await props.params
  const target = parseTargetAddress(decodeURIComponent(address))
  return {
    title: target ? `Observe ${truncateAddress(target)}` : "Invalid target",
    description: target
      ? `On-chain observation of ${target} on Robinhood Chain testnet.`
      : undefined,
    robots: { index: false },
  }
}

/** Shareable observation URL. The page validates; the client view fetches and refreshes. */
export default async function ObserveTargetPage(props: PageProps<"/observe/[address]">) {
  const { address } = await props.params
  const raw = decodeURIComponent(address)
  const target = parseTargetAddress(raw)

  return (
    <div className="space-y-8">
      <nav aria-label="Breadcrumb" className="eos-label">
        <Link href="/observe" className="hover:text-bone">
          Observe
        </Link>{" "}
        / <span className="text-bone">{target ? truncateAddress(target) : "invalid"}</span>
      </nav>
      {target ? (
        <ObservationView key={target} address={target} />
      ) : (
        <div className="space-y-8">
          <ObservationError code="INVALID_ADDRESS" detail={`Received: ${raw.slice(0, 80)}`} />
          <ObserveForm defaultValue={raw.slice(0, 80)} />
        </div>
      )}
    </div>
  )
}
