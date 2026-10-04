import Link from "next/link"

import { EosMark } from "@/components/brand/eos-mark"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main
      id="main"
      className="flex min-h-svh flex-col items-center justify-center px-4 text-center"
    >
      <EosMark className="size-28" title="" />
      <p className="eos-label mt-8 text-ember">404</p>
      <h1 className="eos-display mt-3 text-h3 text-bone">The Eye found nothing here.</h1>
      <p className="mt-3 text-bone-muted">
        This page does not exist — but every address on-chain does.
      </p>
      <div className="mt-8 flex gap-3">
        <Button asChild variant="molten">
          <Link href="/observe">Observe a target</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Home</Link>
        </Button>
      </div>
    </main>
  )
}
