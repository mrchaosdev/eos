"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/cn"

import { primaryNav } from "./nav-links"

export function DesktopNav() {
  const pathname = usePathname()
  return (
    <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
      {primaryNav.map((item) => {
        const active = pathname.startsWith(item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative px-3 py-2 font-mono text-[0.6875rem] tracking-[0.22em] uppercase transition-colors",
              active ? "text-bone" : "text-bone-muted hover:text-bone",
            )}
          >
            {item.label}
            {active ? (
              <span aria-hidden="true" className="absolute inset-x-3 -bottom-px h-px bg-ember" />
            ) : null}
          </Link>
        )
      })}
    </nav>
  )
}
