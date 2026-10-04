import { cn } from "@/lib/cn"

/**
 * The bonding curve as an ember trajectory. It is a *shape*, not market data — the label
 * says so, and no price, cap or volume is ever drawn here.
 */
export function CurveIllustration({ className }: { className?: string }) {
  return (
    <figure className={cn("relative", className)}>
      <svg
        viewBox="0 0 400 220"
        className="h-auto w-full"
        role="img"
        aria-labelledby="curve-caption"
      >
        <defs>
          <linearGradient id="curve-stroke" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#460906" />
            <stop offset="55%" stopColor="#FF4D1F" />
            <stop offset="100%" stopColor="#FFB000" />
          </linearGradient>
          <linearGradient id="curve-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#FF4D1F" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FF4D1F" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[50, 100, 150].map((y) => (
          <line key={y} x1="20" x2="390" y1={y} y2={y} stroke="#1A1A1D" strokeWidth="1" />
        ))}
        <line x1="20" x2="390" y1="200" y2="200" stroke="#2A2728" strokeWidth="1" />
        <line x1="20" x2="20" y1="20" y2="200" stroke="#2A2728" strokeWidth="1" />
        <path d="M20 196 C 140 190, 250 160, 390 30 L390 200 L20 200 Z" fill="url(#curve-fill)" />
        <path
          d="M20 196 C 140 190, 250 160, 390 30"
          fill="none"
          stroke="url(#curve-stroke)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="390" cy="30" r="4" fill="#FFB000" />
        <circle cx="390" cy="30" r="10" fill="none" stroke="#FF6A00" strokeOpacity="0.45" />
        <text
          x="24"
          y="214"
          fill="#A69E92"
          fontSize="9"
          fontFamily="var(--font-geist-mono)"
          letterSpacing="1.5"
        >
          SUPPLY →
        </text>
        <text
          x="12"
          y="24"
          fill="#A69E92"
          fontSize="9"
          fontFamily="var(--font-geist-mono)"
          letterSpacing="1.5"
          transform="rotate(-90 12 24)"
          textAnchor="end"
        >
          PRICE →
        </text>
      </svg>
      <figcaption id="curve-caption" className="eos-label mt-2">
        Illustrative bonding-curve shape · not market data
      </figcaption>
    </figure>
  )
}
