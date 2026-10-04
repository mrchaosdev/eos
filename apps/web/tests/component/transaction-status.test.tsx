import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TransactionStatus } from "@/components/web3/transaction-status"

const hash = `0x${"ab".repeat(32)}` as const

describe("TransactionStatus", () => {
  it("marks the active step and announces it", () => {
    const { container } = render(<TransactionStatus phase="signing" />)
    expect(container.querySelector("[aria-current='step']")).toHaveTextContent("Sign in wallet")
    expect(container.querySelector("[aria-live]")).toHaveTextContent("Sign in wallet")
  })

  it("shows the hash with an explorer link once submitted", () => {
    render(<TransactionStatus phase="confirming" hash={hash} />)
    const link = screen.getByRole("link")
    expect(link).toHaveAttribute("href", expect.stringContaining(`/tx/${hash}`))
  })

  it("announces failure", () => {
    render(<TransactionStatus phase="failed" failedAt="signing" />)
    expect(screen.getByText("Transaction failed")).toBeInTheDocument()
  })
})
