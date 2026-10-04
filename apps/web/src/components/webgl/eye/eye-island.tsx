"use client"

import dynamic from "next/dynamic"
import { useState, useSyncExternalStore } from "react"

import { EyeFallback } from "./eye-fallback"
import { detectQualityTier, readQualityEnvironment, type QualityTier } from "./eye-quality"

// The WebGL chunk loads only on the client, after hydration, and never blocks content.
const EyeCanvas = dynamic(() => import("./eye-canvas"), { ssr: false })

let cachedTier: QualityTier | null = null
const noopSubscribe = () => () => {}
const getTier = () => (cachedTier ??= detectQualityTier(readQualityEnvironment()))

/**
 * Hero Evil Eye. The static frame always renders underneath so the first paint is already
 * the Eye; the live shader fades in over it once its first frame is drawn.
 */
export function EyeIsland() {
  const tier = useSyncExternalStore<QualityTier | null>(noopSubscribe, getTier, () => null)
  const [failed, setFailed] = useState(false)

  return (
    <div className="eos-eye-stage absolute inset-0" aria-hidden="true">
      <EyeFallback />
      {tier && tier !== "static" && !failed ? (
        <EyeCanvas tier={tier} onFallback={() => setFailed(true)} />
      ) : null}
    </div>
  )
}
