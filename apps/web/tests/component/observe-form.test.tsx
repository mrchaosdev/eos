import { fireEvent, render, screen } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { ObserveForm } from "@/features/observe/components/observe-form"

const push = vi.fn()
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }))

describe("ObserveForm", () => {
  beforeEach(() => push.mockReset())

  it("explains an invalid address in text, not just colour", () => {
    render(<ObserveForm />)
    fireEvent.change(screen.getByLabelText(/target/i), { target: { value: "0x123" } })
    fireEvent.click(screen.getByRole("button", { name: /observe/i }))

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Address is not valid for the selected network.",
    )
    expect(screen.getByLabelText(/target/i)).toHaveAttribute("aria-invalid", "true")
    expect(push).not.toHaveBeenCalled()
  })

  it("navigates to the checksummed observation URL", () => {
    render(<ObserveForm />)
    fireEvent.change(screen.getByLabelText(/target/i), {
      target: { value: "0x33e4191705c386532ba27cbf171db86919200b94" },
    })
    fireEvent.click(screen.getByRole("button", { name: /observe/i }))
    expect(push).toHaveBeenCalledWith("/observe/0x33e4191705c386532ba27cBF171Db86919200B94")
  })
})
