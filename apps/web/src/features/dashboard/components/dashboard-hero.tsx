import Image from "next/image"

/**
 * Dashboard banner, full-bleed under the transparent top bar. The art (assets/ui/banner-db.png,
 * 3:1) is made for this slot: its left third is dark for the title and the Eye sits at ~59%
 * across, so the object position keeps the Eye in view down to phone widths. It carries no
 * text or figures; every number on this screen comes from the chain.
 *
 * The negative margins cancel the app shell's padding and the 4rem top bar
 * (see app/(app)/layout.tsx) — change them together.
 */
export function DashboardHero() {
  return (
    <section
      aria-labelledby="dashboard-title"
      className="relative isolate -mx-4 -mt-[5.5rem] overflow-hidden bg-void md:-mx-8 md:-mt-24"
    >
      <Image
        src="/brand/eos-banner-db.webp"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="(min-width: 1024px) calc(100vw - 248px), 100vw"
        className="object-cover object-[59%_38%] opacity-70 md:opacity-100"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.85)_0%,rgba(5,5,5,0.35)_32%,transparent_50%),linear-gradient(180deg,rgba(5,5,5,0.5)_0%,transparent_22%,transparent_70%,var(--eos-void)_100%)]"
      />

      <div className="relative flex min-h-[320px] flex-col justify-center px-6 pt-24 pb-12 md:min-h-[440px] md:px-12 md:pt-28">
        <h1
          id="dashboard-title"
          className="mr-[-0.42em] text-[clamp(2.75rem,5.5vw,4.75rem)] leading-none font-extralight tracking-[0.42em] text-bone uppercase"
        >
          EoS
        </h1>
        <p className="mt-5 font-mono text-[0.75rem] tracking-[0.42em] text-bone uppercase md:text-sm">
          The Eye Sees the Chain
        </p>
        <p className="mt-7 max-w-[15rem] font-mono text-[0.625rem] leading-[1.9] tracking-[0.32em] text-bone-muted uppercase">
          Real-time insight into Robinhood Chain testnet
        </p>
      </div>
    </section>
  )
}
