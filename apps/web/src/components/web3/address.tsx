import { truncateAddress } from "@/lib/format/address"
import { cn } from "@/lib/cn"

import { CopyButton } from "./copy-button"
import { explorerHref } from "./explorer-link"

/** Mono, truncated, copyable, linked. Full value stays available to screen readers. */
export function Address({
  value,
  kind = "address",
  copy = true,
  link = true,
  full = false,
  className,
}: {
  value: string
  kind?: "address" | "tx"
  copy?: boolean
  link?: boolean
  full?: boolean
  className?: string
}) {
  const display = full
    ? value
    : kind === "tx"
      ? truncateAddress(value, 8, 6)
      : truncateAddress(value)
  const text = (
    <span className="font-mono text-[0.8125rem] tabular-nums" title={value}>
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{value}</span>
    </span>
  )
  return (
    <span className={cn("inline-flex min-w-0 items-center gap-1", className)}>
      {link ? (
        <a
          href={explorerHref(kind === "tx" ? { tx: value } : { address: value })}
          target="_blank"
          rel="noopener noreferrer"
          className="truncate text-bone underline-offset-4 hover:text-[#ff8a66] hover:underline"
        >
          {text}
        </a>
      ) : (
        text
      )}
      {copy ? (
        <CopyButton
          value={value}
          label={kind === "tx" ? "Copy transaction hash" : "Copy address"}
        />
      ) : null}
    </span>
  )
}
