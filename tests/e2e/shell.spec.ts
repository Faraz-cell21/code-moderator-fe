import { expect, test } from "@playwright/test";

test("opens the workspace", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Code Moderator");
  await expect(
    page
      .getByRole("main")
      .getByRole("heading", { level: 1, name: "Code Moderator" }),
  ).toBeVisible();
});
