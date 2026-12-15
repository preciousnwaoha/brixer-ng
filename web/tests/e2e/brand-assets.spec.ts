import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route(/https:\/\/(www\.)?facebook\.com\//, (route) => route.fulfill({ contentType: "text/html", body: "" }));
});

test("favicon metadata serves the new SVG, ICO and touch icons", async ({ page, request }) => {
  await page.goto("/about");
  const icons = await page.locator('link[rel="icon"], link[rel="apple-touch-icon"]').evaluateAll((links) => links.map((link) => ({ href: link.getAttribute("href")!, sizes: link.getAttribute("sizes"), rel: link.getAttribute("rel") })));
  expect(icons.some((icon) => icon.href.startsWith("/favicon.ico"))).toBe(true);
  expect(icons.some((icon) => icon.href.startsWith("/icon.svg"))).toBe(true);
  expect(icons.some((icon) => icon.rel === "apple-touch-icon" && icon.sizes === "180x180")).toBe(true);
  expect(icons.some((icon) => icon.sizes === "192x192")).toBe(true);
  expect(icons.some((icon) => icon.sizes === "512x512")).toBe(true);
  for (const icon of icons) expect((await request.get(icon.href)).status()).toBe(200);
  const svg = await (await request.get("/icon.svg")).text();
  expect(svg).toContain("The Brand Fixer");
  expect(svg).not.toContain(">Bx<");
  expect(svg).not.toContain("<text");
});

test("public pages show the full wordmark and its reversed footer version", async ({ page }) => {
  for (const path of ["/", "/services", "/office", "/contact"]) {
    await page.goto(path);
    const header = page.getByRole("banner").getByRole("link", { name: "The Brand Fixer home", exact: true });
    const footer = page.getByRole("contentinfo").getByRole("link", { name: "The Brand Fixer home", exact: true });
    await expect(header.locator("img")).toHaveAttribute("src", "/assets/brand/the-brand-fixer.svg");
    await expect(footer.locator("img")).toHaveAttribute("src", "/assets/brand/the-brand-fixer-inverse.svg");
    for (const width of [320, 640, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${path} at ${width}px`).toBe(true);
    }
  }
});

test("checkout and dashboard branding fit narrow layouts without changing their actions", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("brixer-cart-v1", JSON.stringify([{ serviceCode: "BN", quantity: 1 }])));
  for (const path of ["/checkout", "/checkout/business-name", "/payment/success", "/dashboard"]) {
    await page.goto(path);
    await page.setViewportSize({ width: 320, height: 900 });
    const dashboard = path === "/dashboard";
    if (dashboard) await page.getByRole("button", { name: "Open dashboard menu", exact: true }).click();
    const wordmark = page.getByRole("link", { name: "The Brand Fixer home", exact: true }).filter({ visible: true }).first();
    await expect(wordmark.locator("img")).toBeVisible();
    const bounds = await wordmark.boundingBox();
    expect(bounds!.x).toBeGreaterThanOrEqual(0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(320);
    if (path.startsWith("/checkout")) {
      await expect(page.getByRole("button", { name: /Continue to secure payment/ })).toBeVisible();
    }
  }
});
