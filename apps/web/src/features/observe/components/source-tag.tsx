import { cn } from "@/lib/cn"

/** Every number says where it came from: the RPC (chain truth) or the explorer index. */
export function SourceTag({
  source,
  className,
}: {
  source: "rpc" | "explorer" | "sample"
  className?: string
}) {
  const label = source === "rpc" ? "RPC" : source === "explorer" ? "Explorer" : "Sample"
  return (
    <span
      className={cn(
        "font-mono text-[0.5625rem] tracking-[0.18em] uppercase",
        source === "rpc" ? "text-ok/80" : "text-info/80",
        className,
      )}
      title={
        source === "rpc"
          ? "Read directly from Robinhood Chain testnet RPC"
          : source === "explorer"
            ? "From the Robinhood Chain explorer index (may lag the chain)"
            : "Computed from the most recent indexed transactions"
      }
    >
      {label}
    </span>
  )
}
