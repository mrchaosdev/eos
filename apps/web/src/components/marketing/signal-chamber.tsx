"use client"

import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { signalRings, signalRules, type SignalRing } from "@/features/observe/signals/catalog"
import { cn } from "@/lib/cn"

const severityTone = { info: "neutral", low: "info", medium: "warn", high: "danger" } as const
const RADII = [46, 70, 94, 118, 142]

/**
 * Section 04: the real rule catalogue as concentric rings. Selecting a ring expands it and
 * lists the rules that live there. Plain buttons drive it, so it works by keyboard.
 */
export function SignalChamber() {
  const [selected, setSelected] = useState<SignalRing>("activity")
  const rules = Object.entries(signalRules).filter(([, rule]) => rule.ring === selected)
  const ring = signalRings.find((r) => r.id === selected)!

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
      <div className="relative mx-auto aspect-square w-full max-w-[420px]">
        <svg viewBox="0 0 320 320" className="size-full" aria-hidden="true">
          <defs>
            <radialGradient id="chamber-core">
              <stop offset="0%" stopColor="#FFB000" />
              <stop offset="45%" stopColor="#FF4D1F" />
              <stop offset="100%" stopColor="#460906" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="160" cy="160" r="30" fill="url(#chamber-core)" />
          <path d="M160 140C164 148 164 172 160 180C156 172 156 148 160 140Z" fill="#050505" />
          {signalRings.map((r, i) => {
            const active = r.id === selected
            return (
              <circle
                key={r.id}
                cx="160"
                cy="160"
                r={RADII[i]! + (active ? 6 : 0)}
                fill="none"
                stroke={active ? "#FF4D1F" : "#2A2728"}
                strokeWidth={active ? 1.6 : 1}
                strokeDasharray={active ? undefined : "2 6"}
                style={{ transition: "r 260ms cubic-bezier(.215,.61,.355,1), stroke 200ms" }}
              />
            )
          })}
          <line x1="160" y1="8" x2="160" y2="312" stroke="#FF4D1F" strokeOpacity="0.12" />
        </svg>
      </div>

      <div>
        <div role="radiogroup" aria-label="Signal rings" className="flex flex-wrap gap-2">
          {signalRings.map((r) => (
            <button
              key={r.id}
              type="button"
              role="radio"
              aria-checked={r.id === selected}
              onClick={() => setSelected(r.id)}
              className={cn(
                "rounded-md border px-3 py-1.5 font-mono text-[0.6875rem] tracking-[0.18em] uppercase transition-colors",
                r.id === selected
                  ? "border-ember/60 bg-ember/10 text-bone"
                  : "border-iron text-bone-muted hover:text-bone",
              )}
            >
              {r.label}
            </button>
          ))}
        </div>
        <p className="mt-6 text-lg text-bone" aria-live="polite">
          {ring.description}
        </p>
        <ul className="mt-6 space-y-3">
          {rules.map(([id, rule]) => (
            <li key={id} className="rounded-[12px] border border-iron bg-obsidian p-4">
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
