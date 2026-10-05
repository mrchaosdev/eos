"use client"

import { ArrowRightIcon, CrosshairIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { useId, useState, type FormEvent } from "react"

import { Button } from "@/components/ui/button"
import { NETWORK_LABEL } from "@/lib/chain/chains"
import { eyeState } from "@/lib/eye/eye-state"
import { cn } from "@/lib/cn"

import { INVALID_ADDRESS_MESSAGE, parseTargetAddress } from "../schemas/observe-input"

/**
 * Hero-level product control: [ 0x wallet / contract ][ OBSERVE ].
 * Focus warms the border and focuses the Eye; invalid input explains itself in text.
 */
export function ObserveForm({
  defaultValue = "",
  size = "lg",
  autoFocus = false,
  showNetwork = false,
  className,
}: {
  defaultValue?: string
  size?: "lg" | "md"
  autoFocus?: boolean
  /** Shows which network the target is read from, next to the submit button. */
  showNetwork?: boolean
  className?: string
}) {
  const router = useRouter()
  const inputId = useId()
  const errorId = useId()
  const [value, setValue] = useState(defaultValue)
  const [error, setError] = useState<string | null>(null)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const address = parseTargetAddress(value)
    if (!address) {
      setError(INVALID_ADDRESS_MESSAGE)
      eyeState.set("error")
      return
    }
    setError(null)
    eyeState.set("scanning")
    router.push(`/observe/${address}`)
  }

  return (
    <form onSubmit={onSubmit} noValidate className={cn("w-full", className)} role="search">
      <label htmlFor={inputId} className="eos-label mb-2 block">
        Target · wallet or contract address
      </label>
      <div
        className={cn(
          "group flex flex-col gap-2 rounded-[12px] border bg-obsidian/90 p-1.5 transition-[border-color,box-shadow] duration-200 sm:flex-row sm:items-center",
          "focus-within:border-ember/60 focus-within:shadow-[0_0_0_4px_rgba(255,77,31,0.08)]",
          error ? "border-danger/70" : "border-iron",
        )}
      >
        <div className="flex min-w-0 flex-1 items-center gap-2.5 pl-3">
          <CrosshairIcon
            className="size-4 shrink-0 text-bone-muted group-focus-within:text-ember"
            aria-hidden="true"
          />
          <input
            id={inputId}
            name="address"
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              if (error) setError(null)
            }}
            onFocus={() => eyeState.set("focus")}
            onBlur={() => {
              if (eyeState.get() === "focus") eyeState.set("dormant")
            }}
            placeholder="0x…"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            autoFocus={autoFocus}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            className={cn(
              "w-full min-w-0 bg-transparent font-mono text-bone placeholder:text-bone-muted/50 focus:outline-none",
              size === "lg" ? "h-12 text-[0.9375rem]" : "h-10 text-sm",
            )}
          />
        </div>
        {showNetwork ? (
          <span
            className={cn(
              "hidden shrink-0 items-center gap-2 rounded-md border border-iron px-3.5 text-sm text-bone-muted sm:inline-flex",
              size === "lg" ? "h-12" : "h-10",
            )}
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-ok" />
            {NETWORK_LABEL}
          </span>
        ) : null}
        <Button
          type="submit"
          variant="ember"
          size={size === "lg" ? "lg" : "md"}
          className="w-full sm:w-auto"
        >
          Observe <ArrowRightIcon aria-hidden="true" />
        </Button>
      </div>
      <p
        id={errorId}
        role="alert"
        className={cn("mt-2 min-h-5 text-sm", error ? "text-[#f08074]" : "text-transparent")}
      >
        {error ?? " "}
      </p>
    </form>
  )
}
