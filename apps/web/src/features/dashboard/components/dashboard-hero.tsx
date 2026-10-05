import Image from "next/image"

/**
 * Dashboard banner, full-bleed under the transparent top bar: the Eye from the cinematic key
 * visual sits centre-right, the title left. The crop excludes the artwork's baked-in copy and
 * illustrative stats, so every number on this screen comes from the chain.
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
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-full [mask-image:linear-gradient(90deg,transparent,#000_28%,#000_88%,transparent)] md:w-[80%]"
      >
        <Image
          src="/brand/eos-dashboard-banner.webp"
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 80vw, 100vw"
          className="object-cover object-[50%_40%] opacity-60 md:opacity-100"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(60%_80%_at_62%_45%,rgba(255,77,31,0.10),transparent_70%),linear-gradient(90deg,rgba(5,5,5,0.94)_0%,rgba(5,5,5,0.55)_38%,transparent_62%),linear-gradient(180deg,rgba(5,5,5,0.55)_0%,transparent_28%,transparent_62%,var(--eos-void)_100%)]"
      />

      <div className="relative flex min-h-[300px] flex-col justify-center px-6 pt-24 pb-12 md:min-h-[400px] md:px-12 md:pt-28">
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
