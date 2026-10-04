import { DownloadIcon } from "lucide-react"
import Image from "next/image"

import { Panel, PanelHeader, PanelTitle } from "@/components/ui/panel"

/** Official EoS artwork from the brand pack, sized for each launch surface. */
const brandKit = [
  {
    label: "Token image",
    use: "vibe/vibe token avatar · 1024×1024",
    href: "/brand/kit/eos-token-image-1024.png",
    preview: "/brand/kit/eos-token-image-1024.png",
    square: true,
  },
  {
    label: "Logo mark",
    use: "Transparent PNG · 1024×1024",
    href: "/brand/kit/eos-logo-mark-transparent.png",
    preview: "/brand/eos-emblem-512.webp",
    square: true,
  },
  {
    label: "Wordmark",
    use: "Transparent PNG · horizontal lockup",
    href: "/brand/kit/eos-wordmark-transparent.png",
    preview: "/brand/eos-wordmark.webp",
    square: false,
  },
  {
    label: "X banner",
    use: "Profile header · 1500×500",
    href: "/brand/kit/eos-x-banner-1500x500.jpg",
    preview: "/brand/kit/eos-x-banner-1500x500.jpg",
    square: false,
  },
  {
    label: "Share card",
    use: "Open Graph / Discord · 1200×630",
    href: "/brand/kit/eos-og-card-1200x630.jpg",
    preview: "/brand/kit/eos-og-card-1200x630.jpg",
    square: false,
  },
] as const

export function BrandKitPanel() {
  return (
    <Panel aria-labelledby="brand-kit-title">
      <PanelHeader>
        <PanelTitle id="brand-kit-title">Brand kit</PanelTitle>
      </PanelHeader>
      <p className="mb-4 text-sm text-bone-muted">
        Use these when creating the token on vibe/vibe, the X profile and the showcase post.
      </p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {brandKit.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              download
              className="group flex items-center gap-3 rounded-[12px] border border-iron bg-void/60 p-2.5 transition-colors hover:border-smoke hover:bg-ash"
            >
              <span
                className={`relative shrink-0 overflow-hidden rounded-md bg-void ${item.square ? "size-14" : "h-14 w-24"}`}
              >
                <Image src={item.preview} alt="" fill sizes="96px" className="object-contain" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-bone">{item.label}</span>
                <span className="block truncate text-xs text-bone-muted">{item.use}</span>
              </span>
              <DownloadIcon
                className="size-4 shrink-0 text-bone-muted group-hover:text-bone"
                aria-hidden="true"
              />
              <span className="sr-only">Download {item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
