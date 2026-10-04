import { ArrowUpRightIcon } from "lucide-react"
import Link from "next/link"

import { truncateAddress } from "@/lib/format/address"

import { exampleTargets } from "../constants"

export function ExampleTargets() {
  return (
    <div>
      <p className="eos-label mb-2">Try a real testnet target</p>
      <ul className="flex flex-wrap gap-2">
        {exampleTargets.map((target) => (
          <li key={target.address}>
            <Link
              href={`/observe/${target.address}`}
              className="group inline-flex items-center gap-2 rounded-md border border-iron bg-obsidian/80 px-3 py-1.5 text-sm text-bone-muted transition-colors hover:border-smoke hover:text-bone"
            >
              <span className="text-bone">{target.label}</span>
              <span className="font-mono text-xs">{truncateAddress(target.address)}</span>
              <ArrowUpRightIcon
                className="size-3 opacity-50 group-hover:opacity-100"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
