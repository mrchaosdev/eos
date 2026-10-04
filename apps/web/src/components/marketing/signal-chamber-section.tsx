import { SectionHeading, SectionShell } from "./section-heading"
import { SignalChamber } from "./signal-chamber"

/** Section 04 — The Signal Chamber. */
export function SignalChamberSection() {
  return (
    <SectionShell labelledBy="chamber-title">
      <SectionHeading
        id="chamber-title"
        index="04"
        eyebrow="The Signal Chamber"
        title="Evidence, not accusations."
        description="Every signal EoS raises comes from a published, deterministic rule. These are the rules — the same ones running on every observation."
      />
      <div className="mt-16" data-reveal="fade">
        <SignalChamber />
      </div>
    </SectionShell>
  )
}
