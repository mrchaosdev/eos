"use client"

import { CheckIcon, DownloadIcon, FileUpIcon, PencilIcon, SearchIcon, XIcon } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useId, useMemo, useState, type ChangeEvent, type FormEvent } from "react"
import { toast } from "sonner"

import { truncateAddress } from "@/lib/format/address"
import { formatRelativeTime } from "@/lib/format/time"
import { cn } from "@/lib/cn"

import { useWatchlist, watchlist, type WatchlistItem } from "../watchlist-store"

export function WatchlistList({ variant = "sidebar" }: { variant?: "sidebar" | "page" }) {
  const items = useWatchlist()
  const pathname = usePathname()

  if (variant === "page") return <WatchlistManager items={items} />

  if (items.length === 0) {
    return <p className="rounded-md border border-dashed border-iron p-4 text-sm text-bone-muted">No watched targets yet.</p>
  }

  return (
    <ul className="space-y-1">
      {items.map((item) => {
        const href = `/observe/${item.address}`
        const active = pathname === href
        return (
          <li key={item.address} className="group relative">
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-col gap-0.5 rounded-md border px-3 py-2.5 pr-9 transition-colors",
                active ? "border-ember/40 bg-ember/5" : "border-transparent hover:border-iron hover:bg-ash",
              )}
            >
              <span className="font-mono text-[0.8125rem] text-bone tabular-nums">
                {item.label ?? truncateAddress(item.address)}
              </span>
              <span className="text-xs text-bone-muted">
                {item.label ? `${truncateAddress(item.address)} · ` : ""}added {formatRelativeTime(item.createdAt)}
              </span>
            </Link>
            <button
              type="button"
              onClick={() => watchlist.remove(item.address)}
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded-sm p-1 text-bone-muted opacity-60 transition-opacity group-hover:opacity-100 hover:text-bone focus-visible:opacity-100"
              aria-label={`Stop watching ${item.address}`}
            >
              <XIcon className="size-3.5" aria-hidden="true" />
            </button>
          </li>
        )
      })}
    </ul>
  )
}

function WatchlistManager({ items }: { items: readonly WatchlistItem[] }) {
  const [query, setQuery] = useState("")
  const importId = useId()
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return needle ? items.filter((item) => `${item.label ?? ""} ${item.address}`.toLowerCase().includes(needle)) : items
  }, [items, query])

  function exportList() {
    const file = new Blob([JSON.stringify(items, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(file)
    const link = document.createElement("a")
    link.href = url
    link.download = `eos-watchlist-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1_000)
    toast.success("WATCHLIST EXPORTED", { description: `${items.length} targets saved as JSON.` })
  }

  async function importList(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]
    event.currentTarget.value = ""
    if (!file) return
    if (file.size > 256_000) {
      toast.error("IMPORT FAILED", { description: "The JSON file must be smaller than 256 KB." })
      return
    }
    try {
      const result = watchlist.importItems(JSON.parse(await file.text()))
      if (!result.ok) {
        toast.error("IMPORT FAILED", { description: result.reason })
        return
      }
      toast.success("WATCHLIST IMPORTED", { description: `${result.added} new target${result.added === 1 ? "" : "s"} added.` })
    } catch {
      toast.error("IMPORT FAILED", { description: "Choose a valid EoS watchlist JSON file." })
    }
  }

  return (
    <section aria-label="Manage watched targets" className="space-y-4">
      {items.length > 0 ? (
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="relative min-w-0 flex-1">
            <SearchIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-bone-muted" />
            <span className="sr-only">Filter watchlist</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter by label or address"
              className="h-10 w-full rounded-md border border-iron bg-obsidian pl-10 pr-3 text-sm text-bone placeholder:text-bone-muted/60 focus:border-ember/60 focus:outline-none focus:ring-2 focus:ring-ember/15"
            />
          </label>
          <div className="flex gap-2">
            <input id={importId} type="file" accept="application/json,.json" className="peer sr-only" onChange={importList} />
            <label htmlFor={importId} className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md border border-iron px-3 font-mono text-[0.6875rem] tracking-[0.1em] text-bone-muted uppercase transition-colors hover:border-smoke hover:bg-ash hover:text-bone peer-focus-visible:outline-2 peer-focus-visible:outline-ember">
              <FileUpIcon aria-hidden="true" className="size-4" /> Import
            </label>
            <button type="button" onClick={exportList} className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md border border-iron px-3 font-mono text-[0.6875rem] tracking-[0.1em] text-bone-muted uppercase transition-colors hover:border-smoke hover:bg-ash hover:text-bone">
              <DownloadIcon aria-hidden="true" className="size-4" /> Export
            </button>
          </div>
        </div>
      ) : null}

      {items.length === 0 ? (
        <div className="rounded-[14px] border border-dashed border-iron bg-obsidian/70 px-6 py-12 text-center">
          <p className="eos-display text-2xl text-bone">The field is quiet.</p>
          <p className="mx-auto mt-3 max-w-md text-sm text-bone-muted">Observe an address and add it to your watchlist to keep it close. Targets stay in this browser.</p>
        </div>
      ) : visible.length === 0 ? (
        <p role="status" className="rounded-md border border-dashed border-iron p-6 text-sm text-bone-muted">No watched targets match “{query}”.</p>
      ) : (
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3" aria-live="polite">
          {visible.map((item) => <WatchlistCard key={item.address} item={item} />)}
        </ul>
      )}
      <p className="eos-label" aria-live="polite">{visible.length} shown <span className="text-iron">/</span> {items.length} saved <span className="text-iron">·</span> this browser only</p>
    </section>
  )
}

function WatchlistCard({ item }: { item: WatchlistItem }) {
  const [editing, setEditing] = useState(false)
  const [label, setLabel] = useState(item.label ?? "")

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = label.trim().slice(0, 40) || null
    watchlist.updateLabel(item.address, next)
    setLabel(next ?? "")
    setEditing(false)
    toast.success("TARGET LABEL UPDATED")
  }

  return (
    <li className="group rounded-[12px] border border-iron bg-obsidian/90 p-4 transition-[border-color,background-color] hover:border-smoke hover:bg-ash/70">
      <div className="flex items-start justify-between gap-3">
        <Link href={`/observe/${item.address}`} className="min-w-0 flex-1 rounded-sm focus-visible:outline-ember">
          <span className="eos-label">Observed target</span>
          <span className="mt-2 block truncate font-mono text-base text-bone">{item.label || truncateAddress(item.address)}</span>
          <span className="mt-1 block truncate font-mono text-xs text-bone-muted">{item.address}</span>
          <span className="mt-4 block text-xs text-bone-muted">Added {formatRelativeTime(item.createdAt)} <span className="text-iron">·</span> chain {item.chainId}</span>
        </Link>
        <button type="button" onClick={() => { setLabel(item.label ?? ""); setEditing((value) => !value) }} className="rounded-md border border-transparent p-2 text-bone-muted transition-colors hover:border-iron hover:bg-void hover:text-bone focus-visible:outline-ember" aria-label={`${editing ? "Cancel editing label for" : "Edit label for"} ${truncateAddress(item.address)}`}>
          {editing ? <XIcon className="size-4" aria-hidden="true" /> : <PencilIcon className="size-4" aria-hidden="true" />}
        </button>
        <button type="button" onClick={() => { watchlist.remove(item.address); toast("TARGET RELEASED", { description: `${truncateAddress(item.address)} removed from this browser.` }) }} className="rounded-md border border-transparent p-2 text-bone-muted transition-colors hover:border-blood/50 hover:bg-blood-deep/30 hover:text-bone focus-visible:outline-ember" aria-label={`Remove ${truncateAddress(item.address)} from watchlist`}>
          <XIcon className="size-4" aria-hidden="true" />
        </button>
      </div>
      {editing ? (
        <form onSubmit={save} className="mt-4 flex gap-2 border-t border-iron pt-4">
          <label className="min-w-0 flex-1">
            <span className="sr-only">Label for {truncateAddress(item.address)}</span>
            <input autoFocus maxLength={40} value={label} onChange={(event) => setLabel(event.target.value)} placeholder="Add a short label" className="h-9 w-full rounded-md border border-iron bg-void px-3 text-sm text-bone placeholder:text-bone-muted/60 focus:border-ember/60 focus:outline-none" />
          </label>
          <button type="submit" className="inline-flex h-9 items-center gap-1.5 rounded-md border border-ember/60 px-3 font-mono text-[0.625rem] tracking-[0.12em] text-bone uppercase hover:bg-ember/10">
            <CheckIcon className="size-3.5" aria-hidden="true" /> Save
          </button>
        </form>
      ) : null}
    </li>
  )
}
