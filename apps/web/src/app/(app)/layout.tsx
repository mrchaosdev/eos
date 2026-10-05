import { AppSidebar } from "@/components/layout/app-sidebar"
import { AppStatusbar } from "@/components/layout/app-statusbar"
import { AppTopbar } from "@/components/layout/app-topbar"

/** The application is calmer than the homepage: functional interface over spectacle. */
export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-svh">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppTopbar />
        <main id="main" className="min-w-0 flex-1">
          <div className="mx-auto max-w-[1440px] px-4 py-6 md:px-8 md:py-8">{children}</div>
        </main>
        <AppStatusbar />
      </div>
    </div>
  )
}
