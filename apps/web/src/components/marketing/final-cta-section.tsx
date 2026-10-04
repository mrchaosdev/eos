import { ArrowRightIcon } from "lucide-react"
import Link from "next/link"

import { EyeFocusTarget } from "@/components/motion/eye-focus-target"
import { Button } from "@/components/ui/button"

/**
 * Section 08 — return to the Eye. The landing backdrop lifts its dim here, so the full Eye
 * burns behind this viewport; copy sits in the lower third, never over the pupil.
 */
export function FinalCtaSection() {
  return (
    <section
      data-landing="finale"
      aria-labelledby="final-title"
      className="relative flex min-h-svh flex-col justify-end overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(5,5,5,0.78)_72%,rgba(5,5,5,0.95)_100%)]"
      />
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 pb-20 text-center md:pb-28">
        <h2 id="final-title" className="eos-display text-h2 text-bone" data-reveal="heading">
          Nothing on-chain is invisible.
        </h2>
        <div className="mt-10" data-reveal="fade">
          <EyeFocusTarget>
            <Button asChild variant="molten" size="lg">
              <Link href="/observe">
                Open the Eye <ArrowRightIcon aria-hidden="true" />
              </Link>
            </Button>
          </EyeFocusTarget>
        </div>
      </div>
    </section>
  )
}
