import { ArrowUpRightIcon } from "lucide-react"
import type { ReactNode } from "react"

import { explorerUrls } from "@/lib/chain/explorers"
import { cn } from "@/lib/cn"

type ExplorerTarget = { address: string } | { tx: string } | { token: string }

export function explorerHref(target: ExplorerTarget): string {
  if ("address" in target) return explorerUrls.address(target.address)
  if ("tx" in target) return explorerUrls.tx(target.tx)
  return explorerUrls.token(target.token)
}

export function ExplorerLink({
  children = "Explorer",
  className,
  ...target
}: ExplorerTarget & { children?: ReactNode; className?: string }) {
  return (
    <a
      href={explorerHref(target)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-1 font-mono text-[0.6875rem] tracking-[0.14em] text-bone-muted uppercase underline-offset-4 transition-colors hover:text-bone hover:underline",
        className,
      )}
    >
      {children}
      <ArrowUpRightIcon className="size-3" aria-hidden="true" />
      <span className="sr-only">(opens Robinhood Chain explorer in a new tab)</span>
    </a>
  )
}
