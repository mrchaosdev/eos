"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/cn"

import { appNav, isActivePath } from "./nav-links"

/** Sidebar links: icon + label, an ember rail and warm wash mark the current page. */
export function AppNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  return (
    <nav aria-label="Primary" className="flex flex-col gap-1">
      {appNav.map(({ href, label, icon: Icon }) => {
        const active = isActivePath(pathname, href)
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group relative flex h-11 items-center gap-3.5 rounded-[10px] px-3.5 text-sm transition-[background-color,color] duration-200 ease-(--ease-ui)",
              active
                ? "bg-[linear-gradient(90deg,rgba(255,77,31,0.16),rgba(255,77,31,0.02))] text-bone"
                : "text-bone-muted hover:bg-ash hover:text-bone",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-y-2 left-0 w-0.5 rounded-full bg-ember transition-opacity duration-200",
                active ? "opacity-100" : "opacity-0",
              )}
            />
            <Icon
              aria-hidden="true"
              strokeWidth={1.6}
              className={cn(
                "size-[1.125rem] shrink-0 transition-colors duration-200",
                active ? "text-ember" : "text-bone-muted group-hover:text-bone",
              )}
            />
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
