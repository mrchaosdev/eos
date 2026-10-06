"use client"

import { useState } from "react"

import { EosMark } from "@/components/brand/eos-mark"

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
    <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
      <div
        className="signal-map relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[16px] border border-iron bg-obsidian p-5 md:min-h-[430px] md:p-7"
        data-ring={selected}
      >
        <div className="relative z-10 flex items-start justify-between gap-4">
          <div>
            <p className="eos-label text-ember">Signal topology</p>
            <p className="mt-2 max-w-[15rem] text-sm text-bone-muted">
              A map of the rule groups EoS checks for each observation.
            </p>
          </div>
          <span className="rounded-full border border-iron bg-ash/80 px-3 py-1 font-mono text-[0.6rem] tracking-[0.16em] text-bone-muted uppercase">
            Rule map
          </span>
        </div>

        <div className="signal-map__stage" aria-hidden="true">
          <svg className="signal-map__links" viewBox="0 0 400 300" fill="none">
            <path d="M200 150 200 28M200 150 350 85M200 150 326 260M200 150 74 260M200 150 50 85" />
            <path className="signal-map__link signal-map__link--activity" d="M200 150 200 28" />
            <path className="signal-map__link signal-map__link--value" d="M200 150 350 85" />
            <path className="signal-map__link signal-map__link--counterparties" d="M200 150 326 260" />
            <path className="signal-map__link signal-map__link--code" d="M200 150 74 260" />
            <path className="signal-map__link signal-map__link--reputation" d="M200 150 50 85" />
          </svg>
          <span className="signal-map__orbit signal-map__orbit--outer" />
          <span className="signal-map__orbit signal-map__orbit--middle" />
          <span className="signal-map__orbit signal-map__orbit--inner" />
          <span className="signal-map__core">
            <EosMark className="size-12 md:size-14" title="" />
          </span>
          {signalRings.map((r, i) => {
            const count = Object.values(signalRules).filter((rule) => rule.ring === r.id).length
            return (
              <span
                key={r.id}
                className={`signal-map__node signal-map__node--${r.id}`}
                data-active={r.id === selected}
              >
                <span className="signal-map__node-dot" />
                <span className="signal-map__node-copy">
                  <span className="eos-label">
                    0{i + 1} / {count} rules
                  </span>
                  <span className="mt-1 block font-mono text-[0.62rem] tracking-[0.12em] text-bone uppercase">
                    {r.label}
                  </span>
                </span>
              </span>
            )
          })}
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-iron pt-4">
          <span className="eos-label">Selected ring</span>
          <span className="font-mono text-xs tracking-[0.16em] text-bone uppercase">
            {ring.label} <span className="text-ember">/ {rules.length.toString().padStart(2, "0")}</span>
          </span>
        </div>
      </div>

      <div className="min-w-0">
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
    </div>
  )
}
