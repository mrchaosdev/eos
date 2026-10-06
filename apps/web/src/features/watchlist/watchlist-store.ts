import { useSyncExternalStore } from "react"
import { getAddress, isAddress } from "viem"
import { z } from "zod"

import { supportedChainId } from "@/lib/chain/chains"

/**
 * Local-first watchlist: lives in this browser only, nothing is sent to a server.
 * The shape matches `watchlist_items` in TECH_ARCHITECTURE §10 so it can sync to
 * Supabase later without migration.
 */
const STORAGE_KEY = "eos.watchlist.v1"
const MAX_ITEMS = 50

const itemSchema = z.object({
  address: z.string().refine((v) => isAddress(v, { strict: false })),
  chainId: z.number().int(),
  label: z.string().max(40).nullable(),
  createdAt: z.string(),
})

export type WatchlistItem = z.infer<typeof itemSchema> & { address: `0x${string}` }

const EMPTY: readonly WatchlistItem[] = Object.freeze([])
let cache: readonly WatchlistItem[] | null = null
const listeners = new Set<() => void>()

function read(): readonly WatchlistItem[] {
  if (cache) return cache
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = z.array(itemSchema).safeParse(raw ? JSON.parse(raw) : [])
    cache = parsed.success
      ? parsed.data.map((item) => ({ ...item, address: getAddress(item.address) }))
      : EMPTY
  } catch {
    cache = EMPTY
  }
  return cache
}

function write(items: readonly WatchlistItem[]) {
  cache = items
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Private mode / quota: keep the in-memory copy for this session.
  }
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return
    cache = null
    listener()
  }
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

export const watchlist = {
  has(address: string) {
    return read().some((item) => item.address.toLowerCase() === address.toLowerCase())
  },
  add(address: `0x${string}`, label: string | null = null) {
    if (watchlist.has(address)) return
    const item: WatchlistItem = {
      address: getAddress(address),
      chainId: supportedChainId,
      label,
      createdAt: new Date().toISOString(),
    }
    write([item, ...read()].slice(0, MAX_ITEMS))
  },
  remove(address: string) {
    write(read().filter((item) => item.address.toLowerCase() !== address.toLowerCase()))
  },
  updateLabel(address: string, label: string | null) {
    write(
      read().map((item) =>
        item.address.toLowerCase() === address.toLowerCase()
          ? { ...item, label }
          : item,
      ),
    )
  },
  importItems(value: unknown): { ok: true; added: number } | { ok: false; reason: string } {
    const parsed = z.array(itemSchema).max(MAX_ITEMS).safeParse(value)
    if (!parsed.success) return { ok: false, reason: `Expected a JSON list of up to ${MAX_ITEMS} valid targets.` }
    if (parsed.data.some((item) => item.chainId !== supportedChainId)) {
      return { ok: false, reason: `All targets must belong to chain ${supportedChainId}.` }
    }

    const current = read()
    const known = new Set(current.map((item) => item.address.toLowerCase()))
    const imported: WatchlistItem[] = []
    for (const item of parsed.data) {
      const normalized = getAddress(item.address)
      if (known.has(normalized.toLowerCase())) continue
      known.add(normalized.toLowerCase())
      imported.push({ ...item, address: normalized })
    }
    const added = Math.min(imported.length, Math.max(0, MAX_ITEMS - current.length))
    if (added > 0) write([...current, ...imported.slice(0, added)])
    return { ok: true, added }
  },
}

export function useWatchlist(): readonly WatchlistItem[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY)
}
