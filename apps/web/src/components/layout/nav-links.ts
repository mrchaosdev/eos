import { ActivityIcon, BookmarkIcon, EyeIcon, InfoIcon, RocketIcon } from "lucide-react"

export const primaryNav = [
  { href: "/observe", label: "Observe" },
  { href: "/watchlist", label: "Watchlist" },
  { href: "/launch", label: "Launch" },
  { href: "/about", label: "About" },
] as const

/** Sidebar navigation of the app shell (dashboard layout). */
export const appNav = [
  { href: "/observe", label: "Observe", icon: EyeIcon },
  { href: "/watchlist", label: "Watchlist", icon: BookmarkIcon },
  { href: "/status", label: "Network", icon: ActivityIcon },
  { href: "/launch", label: "Launch", icon: RocketIcon },
  { href: "/about", label: "About", icon: InfoIcon },
] as const

export function isActivePath(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`)
}
