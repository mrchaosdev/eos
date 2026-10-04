// Tileable fractal value-noise texture for the Evil Eye shader.
// Ported verbatim from React Bits "Evil Eye" (https://reactbits.dev/backgrounds/evil-eye).

export const NOISE_SIZE = 256

let cached: Uint8Array | null = null

/** Generated once per page load (~256² × 8 octaves) and reused across tier changes. */
export function getNoiseTexture(): Uint8Array {
  cached ??= generateNoiseTexture(NOISE_SIZE)
  return cached
}

function generateNoiseTexture(size: number): Uint8Array {
  const data = new Uint8Array(size * size * 4)

  function hash(x: number, y: number, s: number): number {
    let n = x * 374761393 + y * 668265263 + s * 1274126177
    n = Math.imul(n ^ (n >>> 13), 1274126177)
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296
  }

  function noise(px: number, py: number, freq: number, seed: number): number {
    const fx = (px / size) * freq
    const fy = (py / size) * freq
    const ix = Math.floor(fx)
    const iy = Math.floor(fy)
    const tx = fx - ix
    const ty = fy - iy
    const w = freq | 0
    const v00 = hash(((ix % w) + w) % w, ((iy % w) + w) % w, seed)
    const v10 = hash((((ix + 1) % w) + w) % w, ((iy % w) + w) % w, seed)
    const v01 = hash(((ix % w) + w) % w, (((iy + 1) % w) + w) % w, seed)
    const v11 = hash((((ix + 1) % w) + w) % w, (((iy + 1) % w) + w) % w, seed)
    return v00 * (1 - tx) * (1 - ty) + v10 * tx * (1 - ty) + v01 * (1 - tx) * ty + v11 * tx * ty
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let v = 0
      let amp = 0.4
      let totalAmp = 0
      for (let o = 0; o < 8; o++) {
        const f = 32 * (1 << o)
        v += amp * noise(x, y, f, o * 31)
        totalAmp += amp
        amp *= 0.65
      }
      v /= totalAmp
      v = (v - 0.5) * 2.2 + 0.5
      v = Math.max(0, Math.min(1, v))
      const val = Math.round(v * 255)
      const i = (y * size + x) * 4
      data[i] = val
      data[i + 1] = val
      data[i + 2] = val
      data[i + 3] = 255
    }
  }

  return data
}
