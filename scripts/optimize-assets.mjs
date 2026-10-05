// Regenerates every web-sized brand asset from the original pack in /assets.
// Run: pnpm assets:optimize
import { mkdir, rm } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const src = (p) => path.join(root, "assets", p)
const web = (p) => path.join(root, "apps/web", p)

await mkdir(web("public/brand/kit"), { recursive: true })

const jobs = [
  // Emblem for the final CTA and brand-kit preview.
  [
    src("brand/eos-logo-mark.png"),
    "public/brand/eos-emblem-512.webp",
    (s) => s.resize(512, 512).webp({ quality: 84 }),
  ],
  // Small marks for header/footer/glyph: trimmed so the emblem fills its box.
  [
    src("brand/eos-logo-mark.png"),
    "public/brand/eos-mark-128.webp",
    (s) =>
      s
        .trim()
        .resize(128, 128, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .webp({ quality: 88 }),
  ],
  [
    src("brand/eos-wordmark-v2.png"),
    "public/brand/eos-wordmark.webp",
    (s) => s.trim().resize({ width: 900 }).webp({ quality: 86 }),
  ],
  [
    src("brand/eos-wordmark-v1.png"),
    "public/brand/eos-wordmark-v1.webp",
    (s) => s.trim().resize({ width: 900 }).webp({ quality: 86 }),
  ],

  // Dashboard banner: the Eye from the cinematic key visual, cropped clear of the baked-in
  // copy and illustrative stat panels so no fake figures reach the product UI.
  [
    src("marketing/eos-cinematic-hero-v1.png"),
    "public/brand/eos-dashboard-banner.webp",
    (s) => s.extract({ left: 380, top: 0, width: 880, height: 528 }).webp({ quality: 82 }),
  ],
  // Sidebar art: the lava pillar from the key visual's left edge, below its stat panel.
  [
    src("marketing/eos-cinematic-hero-v1.png"),
    "public/brand/eos-sidebar-art.webp",
    (s) => s.extract({ left: 0, top: 390, width: 360, height: 420 }).webp({ quality: 80 }),
  ],

  // App icons from the square app icon, on void black so they read on any OS surface.
  [
    src("brand/eos-app-icon.png"),
    "src/app/icon.png",
    (s) => s.resize(512, 512).flatten({ background: "#050505" }).png(),
  ],
  [
    src("brand/eos-app-icon.png"),
    "src/app/apple-icon.png",
    (s) => s.resize(180, 180).flatten({ background: "#050505" }).png(),
  ],

  // Social cards.
  [
    src("marketing/eos-og-card.png"),
    "src/app/opengraph-image.jpg",
    (s) => s.resize(1200, 630, { fit: "cover" }).jpeg({ quality: 84, mozjpeg: true }),
  ],
  [
    src("marketing/eos-og-card.png"),
    "src/app/twitter-image.jpg",
    (s) => s.resize(1200, 630, { fit: "cover" }).jpeg({ quality: 84, mozjpeg: true }),
  ],

  // Brand kit downloads (/launch): token image for vibe/vibe, X banner, OG card, wordmark.
  [
    src("brand/eos-app-icon.png"),
    "public/brand/kit/eos-token-image-1024.png",
    (s) => s.resize(1024, 1024).flatten({ background: "#050505" }).png(),
  ],
  [
    src("brand/eos-logo-mark.png"),
    "public/brand/kit/eos-logo-mark-transparent.png",
    (s) => s.resize(1024, 1024).png(),
  ],
  [
    src("brand/eos-wordmark-v2.png"),
    "public/brand/kit/eos-wordmark-transparent.png",
    (s) => s.trim().resize({ width: 1600 }).png(),
  ],
  [
    src("marketing/eos-x-banner.png"),
    "public/brand/kit/eos-x-banner-1500x500.jpg",
    (s) => s.resize(1500, 500, { fit: "cover" }).jpeg({ quality: 86, mozjpeg: true }),
  ],
  [
    src("marketing/eos-og-card.png"),
    "public/brand/kit/eos-og-card-1200x630.jpg",
    (s) => s.resize(1200, 630, { fit: "cover" }).jpeg({ quality: 86, mozjpeg: true }),
  ],
]

for (const [from, to, transform] of jobs) {
  await transform(sharp(from)).toFile(web(to))
  console.log("wrote", to)
}

// Outputs from earlier versions of this script.
for (const stale of [
  "public/brand/eos-eye-poster.webp",
  "public/brand/eos-emblem.webp",
  "public/brand/eos-eye-320.webp",
  "src/app/icon.svg",
]) {
  await rm(web(stale), { force: true })
}
