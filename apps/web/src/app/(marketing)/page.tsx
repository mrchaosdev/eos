import { FinalCtaSection } from "@/components/marketing/final-cta-section"
import { GazeSection } from "@/components/marketing/gaze-section"
import { HeroSection } from "@/components/marketing/hero-section"
import { HowItWorksSection } from "@/components/marketing/how-it-works-section"
import { LandingBackdrop } from "@/components/marketing/landing-backdrop"
import { LaunchSection } from "@/components/marketing/launch-section"
import { ObserveDemoSection } from "@/components/marketing/observe-demo-section"
import { ProofSection } from "@/components/marketing/proof-section"
import { SignalChamberSection } from "@/components/marketing/signal-chamber-section"

// The network pulse is the only data on this page; refresh it every 30s (ISR).
export const revalidate = 30

export default function HomePage() {
  return (
    <>
      <LandingBackdrop />
      <HeroSection />
      <GazeSection />
      <ObserveDemoSection />
      <SignalChamberSection />
      <HowItWorksSection />
      <LaunchSection />
      <ProofSection />
      <FinalCtaSection />
    </>
  )
}
