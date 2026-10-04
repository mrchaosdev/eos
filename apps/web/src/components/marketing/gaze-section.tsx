import { GazeScanner } from "./gaze-scanner"
import { SectionHeading, SectionShell } from "./section-heading"

const statements = [
  {
    word: "Trace",
    line: "Follow activity through the chain.",
    detail: "Balance, nonce and code read live from Robinhood Chain RPC at a pinned block.",
  },
  {
    word: "Interpret",
    line: "Turn raw transactions into useful signals.",
    detail:
      "Deterministic rules surface bursts, large transfers, repeated counterparties — each with evidence.",
  },
  {
    word: "Watch",
    line: "Keep critical addresses and contracts in sight.",
    detail: "Pin targets to your watchlist and record observations on-chain in EoSRegistry.",
  },
]

/** Section 02 — The Gaze: what EoS actually does. */
export function GazeSection() {
  return (
    <SectionShell id="gaze" labelledBy="gaze-title">
      <SectionHeading
        id="gaze-title"
        index="02"
        eyebrow="The Gaze"
        title={
          <>
            Three movements
            <br className="hidden sm:block" /> of attention.
          </>
        }
      />
      <div className="mt-16 md:mt-24">
        <GazeScanner>
          <ol className="grid gap-px overflow-hidden rounded-[14px] border border-iron bg-iron md:grid-cols-3">
            {statements.map((s, i) => (
              <li
                key={s.word}
                data-gaze-item
                data-reveal="panel"
                className="bg-obsidian p-7 transition-[opacity,background-color] duration-500 group-data-gaze-active/gaze:opacity-45 group-data-gaze-active/gaze:data-lit:bg-ash group-data-gaze-active/gaze:data-lit:opacity-100 md:p-10"
              >
                <p className="eos-label">0{i + 1}</p>
                <h3 className="eos-display mt-6 text-h3 text-bone">{s.word}</h3>
                <p className="mt-4 text-lg text-bone">{s.line}</p>
                <p className="mt-3 text-sm leading-relaxed text-bone-muted">{s.detail}</p>
              </li>
            ))}
          </ol>
        </GazeScanner>
      </div>
    </SectionShell>
  )
}
