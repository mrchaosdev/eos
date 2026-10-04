import { useSyncExternalStore } from "react"

/**
 * The Eye is the living state indicator (blueprint §25). Product code sets the mode;
 * the WebGL eye reads it every frame and the small EyeGlyph re-renders from it.
 */
export type EyeMode =
  "dormant" | "focus" | "scanning" | "result" | "pending" | "confirmed" | "error"

const transient: Partial<Record<EyeMode, { ms: number; then: EyeMode }>> = {
  confirmed: { ms: 2200, then: "result" },
  error: { ms: 1600, then: "dormant" },
}

let mode: EyeMode = "dormant"
let changedAt = 0
let timer: ReturnType<typeof setTimeout> | undefined
const listeners = new Set<() => void>()

function emit() {
  for (const listener of listeners) listener()
}

export const eyeState = {
  get: (): EyeMode => mode,
  changedAt: (): number => changedAt,
  set(next: EyeMode) {
    if (timer) clearTimeout(timer)
    if (next !== mode) {
      mode = next
      changedAt = typeof performance !== "undefined" ? performance.now() : 0
      emit()
    }
    const settle = transient[next]
    if (settle) timer = setTimeout(() => eyeState.set(settle.then), settle.ms)
  },
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
}

export function useEyeMode(): EyeMode {
  return useSyncExternalStore(eyeState.subscribe, eyeState.get, () => "dormant")
}
