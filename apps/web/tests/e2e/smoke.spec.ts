import { expect, test } from "@playwright/test"

const WETH = "0x33e4191705c386532ba27cBF171Db86919200B94"

test.describe("EoS smoke", () => {
  test("homepage loads with hero, real network pulse and no console errors", async ({ page }) => {
    const errors: string[] = []
    page.on("pageerror", (e) => errors.push(e.message))
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()))

    await page.goto("/")
    await expect(page.getByRole("heading", { level: 1 })).toContainText("The Eye")
    await expect(page.getByRole("link", { name: /open the eye/i }).first()).toBeVisible()
    await expect(page.getByText("Latest block")).toBeVisible()
    expect(errors).toEqual([])
  })

  test("invalid address explains itself", async ({ page }) => {
    await page.goto("/observe")
    await page.getByLabel(/target/i).fill("0x123")
    await page.getByRole("button", { name: /^observe/i }).click()
    await expect(page.getByRole("alert").filter({ hasText: /not valid/ })).toContainText(
      "Address is not valid for the selected network.",
    )
  })

  test("observing a real contract renders chain facts and signals", async ({ page }) => {
    await page.goto("/observe")
    await page.getByLabel(/target/i).fill(WETH.toLowerCase())
    await page.getByRole("button", { name: /^observe/i }).click()

    await expect(page).toHaveURL(new RegExp(`/observe/${WETH}$`))
    await expect(page.getByRole("heading", { name: /wrapped eth/i })).toBeVisible()
    await expect(page.getByText("Native balance")).toBeVisible()
    await expect(page.getByRole("tab", { name: /signals/i })).toBeVisible()

    await page.getByRole("tab", { name: /raw/i }).click()
    await expect(page.getByText(/keccak256/)).toBeVisible()
  })

  test("watch button persists a target to the watchlist", async ({ page }) => {
    await page.goto(`/observe/${WETH}`)
    await page.getByRole("button", { name: /^watch$/i }).click()
    await page.goto("/watchlist")
    await expect(page.getByRole("link", { name: /wrapped eth/i }).first()).toBeVisible()
  })

  test("connect dialog opens with plain wallet safety copy", async ({ page }) => {
    await page.goto("/launch")
    await page
      .getByRole("button", { name: /^connect$/i })
      .first()
      .click()
    await expect(page.getByRole("dialog", { name: /enter the watch/i })).toBeVisible()
    await expect(page.getByText(/never asks for your seed phrase/i)).toBeVisible()
  })

  test("launch page links to vibe/vibe testnet", async ({ page }) => {
    await page.goto("/launch")
    await expect(page.getByRole("heading", { level: 1 })).toContainText("The Eye has a market")
    await expect(page.locator('a[href^="https://testnet.vibevibe.fun"]').first()).toBeVisible()
  })

  test("API rejects unsupported chains", async ({ request }) => {
    const res = await request.post("/api/observe", { data: { address: WETH, chainId: 1 } })
    expect(res.status()).toBe(400)
    expect((await res.json()).error.code).toBe("UNSUPPORTED_CHAIN")
  })
})
