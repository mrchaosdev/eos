import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { signalRules } from "@/features/observe/signals/catalog"
import { eosRegistry } from "@/lib/contracts/eos-registry"
import { explorerUrls } from "@/lib/chain/explorers"

export const metadata: Metadata = {
  title: "About",
  description: "What EoS is, where its data comes from and what it does not claim.",
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-[calc(var(--header-height)+3rem)] pb-24 md:px-8">
      <div className="relative mb-12 aspect-[3/1] w-full max-w-xl">
        <Image
          src="/brand/eos-wordmark.webp"
          alt="EoS — The Eye Sees the Chain"
          fill
          priority
          sizes="576px"
          className="object-contain object-left"
        />
      </div>

      <article className="space-y-12 text-bone-muted [&_h2]:font-mono [&_h2]:text-xs [&_h2]:tracking-[0.22em] [&_h2]:text-bone [&_h2]:uppercase [&_p]:mt-3 [&_p]:leading-relaxed">
        <section>
          <h1 className="eos-display text-h2 text-bone">An Eye for Robinhood Chain.</h1>
          <p className="text-lg">
            EoS is an on-chain observation interface. Give it a wallet or contract on Robinhood
            Chain testnet and it returns a structured observation: live state, recent activity,
            token holdings and evidence-backed signals.
          </p>
        </section>

        <section>
          <h2>Where the data comes from</h2>
          <p>
            <strong className="text-bone">Chain truth</strong> — balance, nonce and bytecode are
            read from the Robinhood Chain testnet RPC at one pinned block.{" "}
            <strong className="text-bone">Indexed history</strong> — transactions, token balances,
            verification and labels come from the public Blockscout explorer API, which may lag the
            chain. Every metric in the app is tagged with its source.
          </p>
        </section>

        <section>
          <h2>What signals are — and are not</h2>
          <p>
            EoS runs {Object.keys(signalRules).length} deterministic rules over the facts it
            collects. Each signal shows the evidence that triggered it. Signals describe observable
            behaviour; they never claim intent, and the absence of signals is not a guarantee of
            safety.
          </p>
        </section>

        <section>
          <h2>On-chain record</h2>
          <p>
            Each observation produces a canonical report and its keccak256 hash. Anyone can record
            that hash in the EoSRegistry contract — an owner-less, append-only log that holds no
            funds.{" "}
            {eosRegistry.address ? (
              <a
                className="text-bone underline underline-offset-4"
                href={explorerUrls.address(eosRegistry.address)}
                target="_blank"
                rel="noopener noreferrer"
              >
                View EoSRegistry on the explorer
              </a>
            ) : (
              "The registry deployment is pending for this build."
            )}
          </p>
        </section>

        <section>
          <h2>Privacy</h2>
          <p>
            EoS has no accounts. Your watchlist is stored only in this browser. The observe API does
            not log the addresses you look up. Connecting a wallet shares only your public address,
            and nothing is signed without a preview.
          </p>
        </section>

        <section>
          <h2>Original work</h2>
          <p>
            EoS is an original brand and artwork inspired by the watchful-eye motif of dark fantasy.
            It is not affiliated with or endorsed by any film or book property, Robinhood or
            vibe/vibe. Testnet only — no real funds.
          </p>
        </section>

        <Button asChild variant="molten" size="lg">
          <Link href="/observe">Open the Eye</Link>
        </Button>
      </article>
    </div>
  )
}
