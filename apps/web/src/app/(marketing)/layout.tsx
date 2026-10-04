import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { MotionController } from "@/components/motion/motion-controller"

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader variant="overlay" />
      <main id="main">{children}</main>
      <SiteFooter />
      <MotionController />
    </>
  )
}
