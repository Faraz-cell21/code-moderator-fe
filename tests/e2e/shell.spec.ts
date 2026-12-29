import { expect, test } from "@playwright/test";

test("opens the workspace", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading")).toHaveText("Code Moderator");
});
