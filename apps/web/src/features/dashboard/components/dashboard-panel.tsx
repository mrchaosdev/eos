import { useId, type ReactNode } from "react"

import { cn } from "@/lib/cn"

/** Dashboard section card: tracked title, optional meta and action, flush body. */
export function DashboardPanel({
  title,
  meta,
  action,
  className,
  children,
}: {
  title: string
  meta?: ReactNode
  action?: ReactNode
  className?: string
  children: ReactNode
}) {
  const id = useId()
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-iron bg-obsidian/92",
        className,
      )}
    >
      <header className="flex items-center justify-between gap-3 px-5 pt-5 pb-3">
        <div className="flex items-center gap-3">
          <h2
            id={id}
            className="font-mono text-xs tracking-[0.28em] whitespace-nowrap text-bone uppercase"
          >
            {title}
          </h2>
          {meta}
        </div>
        <div className="shrink-0 whitespace-nowrap">{action}</div>
      </header>
      <div className="min-h-0 flex-1">{children}</div>
    </section>
  )
}
