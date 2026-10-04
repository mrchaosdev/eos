import { SectionHeading, SectionShell } from "./section-heading"

const stages = [
  {
    n: "01",
    title: "Target",
    body: "An address enters the Eye. EoS validates and checksums it before anything else happens.",
  },
  {
    n: "02",
    title: "Trace",
    body: "Balance, nonce and bytecode are read from Robinhood Chain RPC at one pinned block; indexed history comes from the explorer.",
  },
  {
    n: "03",
    title: "Interpret",
    body: "Facts are normalised and passed through deterministic signal rules. Every signal keeps its evidence.",
  },
  {
    n: "04",
    title: "Reveal",
    body: "You receive a structured observation, a canonical report and its keccak256 hash — recordable on-chain.",
  },
]

/** Section 05 — vertical on mobile, four columns on desktop (no pin: content stays readable). */
export function HowItWorksSection() {
  return (
    <SectionShell labelledBy="how-title" className="border-y border-iron/60 bg-obsidian/40">
      <SectionHeading
        id="how-title"
        index="05"
        eyebrow="How EoS works"
        title="Target. Trace. Interpret. Reveal."
      />
      <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
        <span
          aria-hidden="true"
          className="eos-hairline absolute top-5 right-0 left-0 hidden md:block"
        />
        {stages.map((stage) => (
          <li key={stage.n} data-reveal="panel" className="relative">
            <span className="relative z-10 inline-flex size-10 items-center justify-center rounded-full border border-ember/50 bg-void font-mono text-xs text-bone">
              {stage.n}
            </span>
            <h3 className="eos-display mt-6 text-2xl text-bone">{stage.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-bone-muted">{stage.body}</p>
          </li>
        ))}
      </ol>
    </SectionShell>
  )
}
