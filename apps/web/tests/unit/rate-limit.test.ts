import { describe, expect, it } from "vitest"

import { clientKey, createRateLimiter } from "@/server/http/rate-limit"

describe("rate limiter", () => {
  it("allows up to the limit per window, then blocks, then resets", () => {
    const check = createRateLimiter({ limit: 2, windowMs: 1000 })
    expect(check("a", 0).allowed).toBe(true)
    expect(check("a", 10).allowed).toBe(true)
    expect(check("a", 20).allowed).toBe(false)
    expect(check("b", 20).allowed).toBe(true)
    expect(check("a", 1001).allowed).toBe(true)
  })

  it("keys on the first forwarded address", () => {
    expect(clientKey(new Headers({ "x-forwarded-for": "1.2.3.4, 10.0.0.1" }))).toBe("1.2.3.4")
    expect(clientKey(new Headers())).toBe("anonymous")
  })
})
