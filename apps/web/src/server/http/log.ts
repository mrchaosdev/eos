import "server-only"

type LogFields = {
  requestId: string
  route: string
  operation: string
  status: "ok" | "error"
  durationMs: number
  chainId?: number
  errorCode?: string
}

/** Structured, payload-free request log. Addresses and bodies are deliberately omitted. */
export function logRequest(fields: LogFields, error?: unknown) {
  const line = JSON.stringify({ level: fields.status === "ok" ? "info" : "warn", ...fields })
  if (fields.status === "ok") console.info(line)
  else console.warn(line, error instanceof Error ? error.message : "")
}
