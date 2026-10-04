// Renders one frame of the hero Evil Eye shader to apps/web/public/brand/eos-evil-eye-poster.webp.
// The poster is the static Eye for reduced motion, no-WebGL and the pre-hydration frame.
// Re-run after changing eye-shader.ts or eye-noise.ts:  pnpm assets:eye-poster
//
// Frame: 2400×1200, eye centred, scale POSTER_SCALE, flame time POSTER_TIME, pupil centred.
// `.eos-eye-poster` in globals.css sizes it so one shader unit matches the live canvas.
import { readFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { chromium } from "@playwright/test"
import sharp from "sharp"

const POSTER_SCALE = 0.8
const POSTER_TIME = 3.2
const W = 2400
const H = 1200

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const eyeDir = path.join(root, "apps/web/src/components/webgl/eye")
const fragment = readFileSync(path.join(eyeDir, "eye-shader.ts"), "utf8").match(
  /eyeFragmentShader = \/\* glsl \*\/ `([\s\S]*?)`/,
)[1]
// Strip TypeScript annotations from the noise generator so the browser can run it as-is.
const noiseSource = readFileSync(path.join(eyeDir, "eye-noise.ts"), "utf8")
  .match(/function generateNoiseTexture[\s\S]*$/)[0]
  .replace(/\(size: number\): Uint8Array/, "(size)")
  .replace(/\(x: number, y: number, s: number\): number/, "(x, y, s)")
  .replace(/\(px: number, py: number, freq: number, seed: number\): number/, "(px, py, freq, seed)")

const html = `<!doctype html><html><body style="margin:0;background:#050505">
<canvas id="c" width="${W}" height="${H}"></canvas>
<script>
${noiseSource}
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
const gl = document.getElementById("c").getContext("webgl", { preserveDrawingBuffer: true })
const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o }
const p = gl.createProgram()
gl.attachShader(p, sh(gl.VERTEX_SHADER, "attribute vec2 aPosition;void main(){gl_Position=vec4(aPosition,0.,1.);}"))
gl.attachShader(p, sh(gl.FRAGMENT_SHADER, ${JSON.stringify(fragment)}))
gl.linkProgram(p); gl.useProgram(p)
const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b)
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW)
const a = gl.getAttribLocation(p, "aPosition"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex)
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, generateNoiseTexture(256))
for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.REPEAT]]) gl.texParameteri(gl.TEXTURE_2D, k, v)
const U = (n) => gl.getUniformLocation(p, n)
gl.uniform1f(U("uTime"), ${POSTER_TIME}); gl.uniform3f(U("uResolution"), ${W}, ${H}, ${W / H})
gl.uniform1i(U("uNoiseTexture"), 0); gl.uniform1f(U("uPupilSize"), 0.6); gl.uniform1f(U("uIrisWidth"), 0.25)
gl.uniform1f(U("uGlowIntensity"), 0.35); gl.uniform1f(U("uIntensity"), 1.5); gl.uniform1f(U("uScale"), ${POSTER_SCALE})
gl.uniform1f(U("uNoiseScale"), 1); gl.uniform2f(U("uMouse"), 0, 0); gl.uniform1f(U("uPupilFollow"), 1)
gl.uniform3fv(U("uEyeColor"), hex("#FF6F37")); gl.uniform3fv(U("uBgColor"), hex("#050505")); gl.uniform3fv(U("uBlood"), hex("#8E160F"))
gl.uniform2f(U("uOffset"), 0, 0); gl.uniform1f(U("uIgnite"), 1); gl.uniform1f(U("uFlare"), 0); gl.uniform1f(U("uError"), 0)
gl.viewport(0, 0, ${W}, ${H}); gl.drawArrays(gl.TRIANGLES, 0, 3)
window.done = true
</script></body></html>`

const browser = await chromium.launch({
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
})
const page = await browser.newPage({ viewport: { width: W, height: H } })
await page.setContent(html)
await page.waitForFunction(() => window.done === true)
const png = await page.locator("#c").screenshot()
await browser.close()

const out = path.join(root, "apps/web/public/brand/eos-evil-eye-poster.webp")
await sharp(png).resize(1600, 800).webp({ quality: 84 }).toFile(out)
console.log("wrote", path.relative(root, out))
