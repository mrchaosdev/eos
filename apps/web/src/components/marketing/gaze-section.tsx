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
      <div className="mt-12 md:mt-16">
        <GazeScanner>
          <ol className="divide-y divide-iron/80 border-y border-iron/80">
            {statements.map((s, i) => (
              <li
                key={s.word}
                data-gaze-item
                data-reveal="panel"
                className="group relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 gap-y-3 px-2 py-7 transition-[opacity,background-color] duration-500 group-data-gaze-active/gaze:opacity-45 group-data-gaze-active/gaze:data-lit:bg-ash/35 group-data-gaze-active/gaze:data-lit:opacity-100 sm:grid-cols-[4rem_minmax(0,1fr)_minmax(14rem,0.8fr)] sm:items-center sm:gap-8 sm:px-5 md:py-9"
              >
                <p className="font-mono text-sm tracking-[0.16em] text-ember sm:text-base">0{i + 1}<span className="text-bone-muted/50"> / 03</span></p>
                <div>
                  <h3 className="eos-display text-h3 text-bone">{s.word}</h3>
                  <p className="mt-2 text-base text-bone sm:text-lg">{s.line}</p>
                </div>
                <p className="col-start-2 text-sm leading-relaxed text-bone-muted sm:col-start-auto sm:border-l sm:border-iron/80 sm:pl-5">{s.detail}</p>
              </li>
            ))}
          </ol>
        </GazeScanner>
      </div>
    </SectionShell>
  )
}
