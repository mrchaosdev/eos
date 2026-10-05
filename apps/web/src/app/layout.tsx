import type { Metadata, Viewport } from "next"
import { Cinzel, Geist, Geist_Mono } from "next/font/google"

import { Providers } from "@/components/web3/providers"
import { publicEnv } from "@/lib/env/public"
import { motionClassScript } from "@/lib/motion/reduced-motion"

import "./globals.css"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })
const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
})

const description =
  "Observe wallets, contracts and on-chain signals through an immersive intelligence interface built for Robinhood Chain testnet."

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv.appUrl),
  title: { default: "EoS — The Eye Sees the Chain", template: "%s — EoS" },
  description,
  applicationName: "EoS",
  keywords: [
    "Robinhood Chain",
    "testnet",
    "on-chain intelligence",
    "vibe/vibe",
    "wallet observer",
    "EoS",
  ],
  openGraph: {
    type: "website",
    siteName: "EoS",
    title: "EoS — The Eye Sees the Chain",
    description,
  },
  twitter: { card: "summary_large_image", title: "EoS — The Eye Sees the Chain", description },
}

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
}

/** Server component. Only <Providers> is a client boundary. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${cinzel.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionClassScript }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
