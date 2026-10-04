import { ArrowDownIcon, ArrowRightIcon } from "lucide-react"
import Link from "next/link"

import { EyeFocusTarget } from "@/components/motion/eye-focus-target"
import { HeroChoreography } from "@/components/motion/hero-choreography"
import { Button } from "@/components/ui/button"

/**
 * Section 01 — The Awakening. The Eye itself is the fixed landing backdrop; this section only
 * adds readability scrims. Copy lower-left, Eye center-right; text never sits in the pupil.
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      data-landing="hero"
      className="relative isolate min-h-svh overflow-hidden"
    >
      {/* Readability scrims are independent of shader state. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,transparent_26%,rgba(5,5,5,0.82)_46%,rgba(5,5,5,0.96)_78%)] md:bg-[linear-gradient(90deg,rgba(5,5,5,0.88)_0%,rgba(5,5,5,0.55)_38%,transparent_62%),linear-gradient(180deg,transparent_60%,rgba(5,5,5,0.9)_100%)]"
      />

      <HeroChoreography className="relative z-10 mx-auto flex min-h-svh max-w-[1440px] flex-col justify-end px-4 pt-(--header-height) pb-14 md:justify-center md:px-8 md:pb-20">
        <div className="max-w-2xl">
          <p data-hero="meta" className="eos-label mb-6 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-ember shadow-[0_0_10px_rgba(255,77,31,0.9)]"
            />
            Live MVP · Robinhood Chain testnet
          </p>
          <h1 id="hero-title" className="eos-display text-hero text-bone">
            {["The Eye", "sees the", "chain"].map((line, i, lines) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <span data-hero="line" className="block whitespace-nowrap">
                  {line}
                  {i === lines.length - 1 ? <span className="text-ember">.</span> : null}
                </span>
              </span>
            ))}
          </h1>
          <p
            data-hero="copy"
            className="mt-6 max-w-md text-lg leading-relaxed text-bone-muted md:text-xl"
          >
            Observe contracts, wallets and signals before the noise sees you.
          </p>
          <div data-hero="cta" className="mt-9 flex flex-col gap-3 sm:flex-row">
            <EyeFocusTarget className="flex">
              <Button asChild variant="molten" size="lg" className="w-full sm:w-auto">
                <Link href="/observe">
                  Open the Eye <ArrowRightIcon aria-hidden="true" />
                </Link>
              </Button>
            </EyeFocusTarget>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
              <Link href="#launch">View launch</Link>
            </Button>
          </div>
        </div>
        <a
          href="#gaze"
          data-hero="hint"
          className="eos-label absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 hover:text-bone md:flex"
        >
          <ArrowDownIcon className="size-3.5" aria-hidden="true" /> Scroll
        </a>
      </HeroChoreography>
    </section>
  )
}
