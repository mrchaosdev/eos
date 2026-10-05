/** Re-mounts on every navigation, so each page eases in instead of snapping (CSS only). */
export default function AppTemplate({ children }: { children: React.ReactNode }) {
  return <div className="eos-enter">{children}</div>
}
