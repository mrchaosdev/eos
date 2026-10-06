import type { ReactNode } from "react"

import { cn } from "@/lib/cn"

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
  id,
}: {
  index?: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: "left" | "center"
  className?: string
  id?: string
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className="eos-label mb-4 flex items-center gap-3 text-ember" data-reveal="fade">
        {index ? <span className="text-bone-muted">{index}</span> : null}
        {index ? <span aria-hidden="true" className="h-px w-8 bg-ember/60" /> : null}
        {eyebrow}
      </p>
      <h2 id={id} className="eos-display text-h2 text-bone" data-reveal="heading">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-lg leading-relaxed text-bone-muted" data-reveal="fade">
          {description}
        </p>
      ) : null}
    </div>
  )
}

export function SectionShell({
  children,
  className,
  labelledBy,
  id,
}: {
  children: ReactNode
  className?: string
  labelledBy?: string
  id?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative py-20 md:py-28", className)}
    >
      <div className="mx-auto max-w-[1280px] px-4 md:px-8">{children}</div>
    </section>
  )
}
