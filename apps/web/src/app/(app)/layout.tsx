import { AppSidebar } from "@/components/layout/app-sidebar"
import { SiteHeader } from "@/components/layout/site-header"

/** The application is calmer than the homepage: functional interface over spectacle. */
export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader variant="solid" />
      <div className="flex min-h-svh pt-(--header-height)">
        <AppSidebar />
        <main id="main" className="min-w-0 flex-1">
          <div className="mx-auto max-w-[1200px] px-4 py-8 md:px-8 md:py-12">{children}</div>
        </main>
      </div>
    </>
  )
}
