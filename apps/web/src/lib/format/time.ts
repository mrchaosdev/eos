const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto", style: "short" })

const steps: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 365 * 24 * 3600],
  ["month", 30 * 24 * 3600],
  ["day", 24 * 3600],
  ["hour", 3600],
  ["minute", 60],
  ["second", 1],
]

export function formatRelativeTime(iso: string, now: number = Date.now()): string {
  const deltaSeconds = Math.round((new Date(iso).getTime() - now) / 1000)
  const abs = Math.abs(deltaSeconds)
  for (const [unit, size] of steps) {
    if (abs >= size || unit === "second") {
      return relative.format(Math.round(deltaSeconds / size), unit)
    }
  }
  return iso
}

const utcFormatter = new Intl.DateTimeFormat("en-GB", {
  year: "numeric",
  month: "short",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  timeZone: "UTC",
  hour12: false,
})

export function formatUtc(iso: string): string {
  return `${utcFormatter.format(new Date(iso))} UTC`
}
