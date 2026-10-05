"use client"

import { SearchIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useId, useRef, useState, type FormEvent } from "react"

import {
  INVALID_ADDRESS_MESSAGE,
  parseTargetAddress,
} from "@/features/observe/schemas/observe-input"
import { eyeState } from "@/lib/eye/eye-state"
import { cn } from "@/lib/cn"

/** Compact address search for the top bar. Press “/” anywhere to focus it. */
export function TopbarSearch({ className }: { className?: string }) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const inputId = useId()
  const errorId = useId()
  const [value, setValue] = useState("")
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return
      const t = e.target as HTMLElement | null
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return
      e.preventDefault()
      inputRef.current?.focus()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const address = parseTargetAddress(value)
    if (!address) {
      setError(INVALID_ADDRESS_MESSAGE)
      return
    }
    setError(null)
    setValue("")
    inputRef.current?.blur()
    eyeState.set("scanning")
    router.push(`/observe/${address}`)
  }

  return (
    <form onSubmit={onSubmit} noValidate className={cn("relative", className)}>
      <label htmlFor={inputId} className="sr-only">
        Search address
      </label>
      <div
        className={cn(
          "flex h-10 items-center gap-2.5 rounded-[10px] border bg-obsidian/80 pr-1.5 pl-3 transition-[border-color,box-shadow] duration-200",
          "focus-within:border-ember/50 focus-within:shadow-[0_0_0_3px_rgba(255,77,31,0.08)]",
          error ? "border-danger/70" : "border-iron",
        )}
      >
        <SearchIcon className="size-4 shrink-0 text-bone-muted" aria-hidden="true" />
        <input
          ref={inputRef}
          id={inputId}
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            if (error) setError(null)
          }}
          onBlur={() => setError(null)}
          placeholder="Search by address…"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="h-full w-full min-w-0 bg-transparent font-mono text-[0.8125rem] text-bone placeholder:font-sans placeholder:text-bone-muted/60 focus:outline-none"
        />
        <kbd
          aria-hidden="true"
          className="hidden h-6 min-w-6 items-center justify-center rounded-md border border-iron px-1.5 font-mono text-[0.6875rem] text-bone-muted sm:inline-flex"
        >
          /
        </kbd>
        <button type="submit" className="sr-only">
          Search
        </button>
      </div>
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="absolute top-full right-0 left-0 mt-1.5 rounded-md border border-danger/40 bg-obsidian px-3 py-2 text-xs text-[#f08074] shadow-lg"
        >
          {error}
        </p>
      ) : null}
    </form>
  )
}
