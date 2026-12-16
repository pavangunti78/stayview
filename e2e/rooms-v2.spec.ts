import { test, expect } from "@playwright/test";

test.describe("Room Listing Page V2", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/rooms");
  });

  test("shows the V2 hero cards and loyalty badge", async ({ page }) => {
    await expect(page.locator("article").first()).toBeVisible();
    await expect(page.locator("article").first().locator(".aspect-\\[16\\/9\\]")).toBeVisible();
    await expect(page.getByText(/Earn ~[\d,]+ pts/).first()).toBeVisible();
  });

  test("filters rooms by multiple amenities with AND semantics", async ({ page }) => {
    await page.getByRole("button", { name: "Ocean view" }).click();
    await page.getByRole("button", { name: "Balcony" }).click();

    await expect(page.getByRole("button", { name: "Ocean view" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("button", { name: "Balcony" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("article")).toHaveCount(2);
    await expect(page.getByText("Harbor View King")).toBeVisible();
    await expect(page.getByText("Deluxe Ocean Double")).toBeVisible();
  });

  test("offers a waitlist CTA for sold-out rooms", async ({ page }) => {
    const soldOutCard = page.locator("article").filter({ hasText: "Deluxe Ocean Double" });

    await expect(soldOutCard.getByText("Sold Out")).toBeVisible();
    await expect(soldOutCard.getByRole("button", { name: "Get notified" })).toBeVisible();
  });
});
