import { ArrowUpRightIcon, CircleDotIcon } from "lucide-react"
import Link from "next/link"

import { ObserveForm } from "@/features/observe/components/observe-form"
import { exampleTargets } from "@/features/observe/constants"
import { truncateAddress } from "@/lib/format/address"

/** The main control: address in, observation out. Examples sit to the side, as one click. */
export function ObserveConsole() {
  return (
    <section
      aria-labelledby="observe-console-title"
      className="grid gap-6 rounded-[14px] border border-iron bg-obsidian/92 p-5 md:p-7 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-10"
    >
      <div className="min-w-0">
        <h2
          id="observe-console-title"
          className="font-mono text-xs tracking-[0.32em] text-bone uppercase"
        >
          Observe
        </h2>
        <p className="mt-1.5 mb-5 text-sm text-bone-muted">
          Enter any Robinhood Chain testnet wallet or contract. Results are read live.
        </p>
        <ObserveForm autoFocus showNetwork />
      </div>

      <div className="border-t border-iron/70 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
        <p className="eos-label mb-3">Try examples</p>
        <ul className="space-y-1">
          {exampleTargets.map((target) => (
            <li key={target.address}>
              <Link
                href={`/observe/${target.address}`}
                className="group -mx-2 flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm text-bone-muted transition-colors duration-200 hover:bg-ash hover:text-bone"
              >
                <CircleDotIcon
                  className="size-3.5 shrink-0 text-bone-muted/70 transition-colors group-hover:text-ember"
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1 truncate">
                  <span className="text-bone">{target.label}</span>
                  <span className="ml-2 font-mono text-xs">{truncateAddress(target.address)}</span>
                </span>
                <ArrowUpRightIcon
                  className="size-3.5 shrink-0 opacity-40 transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
