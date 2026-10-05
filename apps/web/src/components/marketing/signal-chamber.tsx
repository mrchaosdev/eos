"use client"

import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { signalRings, signalRules, type SignalRing } from "@/features/observe/signals/catalog"
import { cn } from "@/lib/cn"

const severityTone = { info: "neutral", low: "info", medium: "warn", high: "danger" } as const

/**
 * Section 04: the real rule catalogue grouped by ring. Selecting a ring lists the rules that
 * live there. Plain buttons drive it, so it works by keyboard.
 */
export function SignalChamber() {
  const [selected, setSelected] = useState<SignalRing>("activity")
  const rules = Object.entries(signalRules).filter(([, rule]) => rule.ring === selected)
  const ring = signalRings.find((r) => r.id === selected)!

  return (
    <div>
      <div role="radiogroup" aria-label="Signal rings" className="flex flex-wrap gap-2">
        {signalRings.map((r) => {
          const count = Object.values(signalRules).filter((rule) => rule.ring === r.id).length
          return (
            <button
              key={r.id}
              type="button"
              role="radio"
              aria-checked={r.id === selected}
              onClick={() => setSelected(r.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[0.6875rem] tracking-[0.18em] uppercase transition-[background-color,border-color,color] duration-200 ease-(--ease-ui)",
                r.id === selected
                  ? "border-ember/60 bg-ember/10 text-bone"
                  : "border-iron text-bone-muted hover:border-smoke hover:text-bone",
              )}
            >
              {r.label}
              <span className="text-bone-muted/70">{count}</span>
            </button>
          )
        })}
      </div>
      <p className="mt-6 max-w-2xl text-lg text-bone" aria-live="polite">
        {ring.description}
      </p>
      <ul key={selected} className="eos-enter mt-6 grid gap-3 md:grid-cols-2">
        {rules.map(([id, rule]) => (
          <li
            key={id}
            className="rounded-[12px] border border-iron bg-obsidian/92 p-5 transition-colors duration-200 hover:border-smoke"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs tracking-[0.2em] text-bone uppercase">
                {rule.title}
              </span>
              <Badge tone={severityTone[rule.severity]}>{rule.severity}</Badge>
            </div>
            <p className="mt-2 text-sm text-bone-muted">{rule.criterion}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
