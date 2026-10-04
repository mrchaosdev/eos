"use client"

import { useEffect, useRef, useState } from "react"

import { eyeStage } from "@/lib/eye/eye-stage"
import { eyeState } from "@/lib/eye/eye-state"
import { cn } from "@/lib/cn"

import {
  damp,
  EVIL_EYE_DEFAULTS,
  eyeLayout,
  introProgress,
  targetsForMode,
  type EyeUniformState,
} from "./eye-controller"
import { getNoiseTexture, NOISE_SIZE } from "./eye-noise"
import { downgradeTier, tierSettings, type QualityTier } from "./eye-quality"
import { eyeFragmentShader, eyeVertexShader } from "./eye-shader"

type RenderTier = Exclude<QualityTier, "static">

const UNIFORMS = [
  "uTime",
  "uResolution",
  "uNoiseTexture",
  "uPupilSize",
  "uIrisWidth",
  "uGlowIntensity",
  "uIntensity",
  "uScale",
  "uNoiseScale",
  "uMouse",
  "uPupilFollow",
  "uEyeColor",
  "uBgColor",
  "uOffset",
  "uIgnite",
  "uFlare",
  "uError",
  "uBlood",
] as const

type Uniforms = Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>

/**
 * React Bits Evil Eye on a raw WebGL canvas, wrapped in the EoS performance contract:
 * capped DPR, adaptive tiers, paused off-screen / in hidden tabs, context-loss fallback,
 * and driven by the global eye state.
 */
export default function EyeCanvas({
  tier: initialTier,
  onFallback,
  onReady,
  className,
}: {
  tier: RenderTier
  onFallback: () => void
  /** Fired once, after the first frame is on screen. */
  onReady?: () => void
  className?: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [tier, setTier] = useState<RenderTier>(initialTier)
  const [ready, setReady] = useState(false)
  const onFallbackRef = useRef(onFallback)
  const onReadyRef = useRef(onReady)
  // Survive tier downgrades so the intro never replays and flames never jump.
  const startRef = useRef(-1)
  const flameTimeRef = useRef(0)
  useEffect(() => {
    onFallbackRef.current = onFallback
    onReadyRef.current = onReady
  }, [onFallback, onReady])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
      preserveDrawingBuffer: false,
    })
    if (!gl) {
      onFallbackRef.current()
      return
    }

    const settings = tierSettings[tier]
    const program = createProgram(gl, eyeVertexShader, eyeFragmentShader)
    if (!program) {
      onFallbackRef.current()
      return
    }

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const aPosition = gl.getAttribLocation(program, "aPosition")
    gl.enableVertexAttribArray(aPosition)
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0)
    gl.useProgram(program)

    const texture = gl.createTexture()
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      NOISE_SIZE,
      NOISE_SIZE,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      getNoiseTexture(),
    )
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT)

    const u = Object.fromEntries(
      UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)]),
    ) as Uniforms

    const d = EVIL_EYE_DEFAULTS
    gl.uniform1i(u.uNoiseTexture, 0)
    gl.uniform1f(u.uIrisWidth, d.irisWidth)
    gl.uniform1f(u.uNoiseScale, d.noiseScale)
    gl.uniform1f(u.uPupilFollow, d.pupilFollow)
    gl.uniform3fv(u.uEyeColor, hexToVec3(d.eyeColor))
    gl.uniform3fv(u.uBgColor, hexToVec3(d.backgroundColor))
    gl.uniform3fv(u.uBlood, hexToVec3(d.bloodColor))

    const coarse = window.matchMedia("(pointer: coarse)").matches
    const state: EyeUniformState = {
      intensity: d.intensity,
      pupilSize: d.pupilSize,
      glow: d.glowIntensity,
      flameSpeed: d.flameSpeed,
      flare: 0,
      error: 0,
    }
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    let focus = eyeStage.getFocus()
    let width = 0
    let height = 0
    let raf = 0
    let running = false
    let visible = true
    let last = 0
    let lastDraw = 0
    let firstFrameDrawn = false
    const frameTimes: number[] = []
    const minFrameMs = 1000 / settings.fps - 1

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, settings.maxDpr)
      width = Math.max(1, Math.round(rect.width * dpr))
      height = Math.max(1, Math.round(rect.height * dpr))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        gl.viewport(0, 0, width, height)
      }
    }

    // Same mapping as React Bits (−1…1 across the stage), measured from the eye centre.
    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const layout = eyeLayout(rect.width, rect.height, focus)
      const cx = rect.left + rect.width * layout.center[0]
      const cy = rect.top + rect.height * layout.center[1]
      mouse.tx = clamp((event.clientX - cx) / (rect.width * 0.5), -1, 1)
      mouse.ty = clamp(-(event.clientY - cy) / (rect.height * 0.5), -1, 1)
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (now - lastDraw < minFrameMs) return
      if (startRef.current < 0) startRef.current = now
      const dt = Math.min(0.1, last ? (now - last) / 1000 : 0.016)
      last = now
      lastDraw = now
      const elapsed = (now - startRef.current) / 1000

      if (coarse) {
        mouse.tx = Math.sin(elapsed * 0.13) * 0.35
        mouse.ty = Math.cos(elapsed * 0.1) * 0.2
      }
      mouse.x = damp(mouse.x, mouse.tx, 3, dt)
      mouse.y = damp(mouse.y, mouse.ty, 3, dt)

      const target = targetsForMode(eyeState.get(), now - eyeState.changedAt(), elapsed)
      state.intensity = damp(state.intensity, target.intensity, 3, dt)
      state.pupilSize = damp(state.pupilSize, target.pupilSize, 5, dt)
      state.glow = damp(state.glow, target.glow, 3, dt)
      state.flameSpeed = damp(state.flameSpeed, target.flameSpeed, 2, dt)
      state.flare = target.flare
      state.error = target.error
      flameTimeRef.current += dt * state.flameSpeed

      focus = damp(focus, eyeStage.getFocus(), 3.5, dt)
      const layout = eyeLayout(width, height, focus)

      gl.uniform1f(u.uTime, flameTimeRef.current)
      gl.uniform3f(u.uResolution, width, height, width / height)
      gl.uniform1f(u.uScale, layout.scale)
      gl.uniform2f(u.uOffset, layout.offset[0], layout.offset[1])
      gl.uniform2f(u.uMouse, mouse.x, mouse.y)
      gl.uniform1f(u.uIntensity, state.intensity)
      gl.uniform1f(u.uPupilSize, state.pupilSize)
      gl.uniform1f(u.uGlowIntensity, state.glow)
      gl.uniform1f(u.uIgnite, introProgress(elapsed).ignite)
      gl.uniform1f(u.uFlare, state.flare)
      gl.uniform1f(u.uError, state.error)
      gl.drawArrays(gl.TRIANGLES, 0, 3)

      if (!firstFrameDrawn) {
        firstFrameDrawn = true
        setReady(true)
        onReadyRef.current?.()
      }
      sampleFrameTime(dt * 1000)
    }

    // Adaptive quality: after warm-up, a sustained slow frame time drops one tier.
    const sampleFrameTime = (ms: number) => {
      if (frameTimes.length >= 90) return
      frameTimes.push(ms)
      if (frameTimes.length < 90) return
      const avg = frameTimes.slice(30).reduce((a, b) => a + b, 0) / 60
      const budget = settings.fps === 30 ? 45 : 24
      if (avg > budget) {
        const next = downgradeTier(tier)
        if (next === "static") onFallbackRef.current()
        else setTier(next)
      }
    }

    const play = () => {
      if (running || !visible || document.hidden) return
      running = true
      last = 0
      raf = requestAnimationFrame(frame)
    }
    const pause = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true
      if (visible) play()
      else pause()
    })
    io.observe(canvas)

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const onVisibility = () => (document.hidden ? pause() : play())
    const onContextLost = (event: Event) => {
      event.preventDefault()
      pause()
      onFallbackRef.current()
    }

    document.addEventListener("visibilitychange", onVisibility)
    canvas.addEventListener("webglcontextlost", onContextLost)
    if (!coarse) window.addEventListener("pointermove", onPointer, { passive: true })

    resize()
    play()

    return () => {
      pause()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
      canvas.removeEventListener("webglcontextlost", onContextLost)
      window.removeEventListener("pointermove", onPointer)
      gl.deleteTexture(texture)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    }
  }, [tier])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-tier={tier}
      className={cn(
        "absolute inset-0 size-full transition-opacity duration-1000 ease-out",
        ready ? "opacity-100" : "opacity-0",
        className,
      )}
    />
  )
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v))
}

function hexToVec3(hex: string): [number, number, number] {
  const h = hex.replace("#", "")
  return [
    Number.parseInt(h.slice(0, 2), 16) / 255,
    Number.parseInt(h.slice(2, 4), 16) / 255,
    Number.parseInt(h.slice(4, 6), 16) / 255,
  ]
}

function createProgram(gl: WebGLRenderingContext, vertex: string, fragment: string) {
  const vs = compile(gl, gl.VERTEX_SHADER, vertex)
  const fs = compile(gl, gl.FRAGMENT_SHADER, fragment)
  if (!vs || !fs) return null
  const program = gl.createProgram()
  if (!program) return null
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  gl.deleteShader(vs)
  gl.deleteShader(fs)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("[eos:eye] program link failed", gl.getProgramInfoLog(program))
    gl.deleteProgram(program)
    return null
  }
  return program
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn("[eos:eye] shader compile failed", gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    return null
  }
  return shader
}
