import { expect, test } from "@playwright/test";

for (const width of [390, 1280]) {
  test(`review a sample by keyboard at ${width}px`, async ({
    page,
    baseURL,
  }) => {
    await page.setViewportSize({ width, height: 850 });
    const unexpected: string[] = [];
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (url.origin !== baseURL || url.pathname.startsWith("/api/"))
        unexpected.push(url.href);
    });
    await page.goto("/docs/preview.html");
    const key = (key: string) => page.keyboard.press(key);
    const button = (name: string) => page.getByRole("button", { name });
    const fits = async () =>
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
    await expect(button("View evidence for Ledger")).toBeVisible();
    await fits();
    await key("Tab");
    await key("Tab");
    await expect(button("View evidence for Parcel")).toBeFocused();
    await key("Enter");
    await expect(page.getByRole("heading", { name: "Evidence" })).toBeFocused();
    await fits();
    await key("Tab");
    await expect(page.getByLabel("Source code")).toBeFocused();
    await key("Tab");
    await key("Enter");
    await expect(
      page.getByRole("heading", { name: "Patch review" }),
    ).toBeFocused();
    await fits();
    await key("Tab");
    await expect(page.getByLabel("Unified diff")).toBeFocused();
    await key("Tab");
    await key("Tab");
    await key("Enter");
    await expect(page.getByRole("status")).toContainText("Approved");
    await button("← Evidence").click();
    await expect(button("Review patch")).toBeFocused();
    await button("← Dashboard").click();
    await expect(button("View evidence for Parcel")).toBeFocused();
    expect(unexpected).toEqual([]);
  });
}
