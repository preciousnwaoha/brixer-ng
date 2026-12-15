import { test, expect } from "@playwright/test";

const pages = [
  { path: "/about", heading: /people behind your next business step/i },
  { path: "/office", heading: /visit the people behind Brixer/i },
  { path: "/delivery", heading: /documents, delivered across Nigeria/i },
  { path: "/contact", heading: /how can we help/i },
  { path: "/help", heading: /answers for your next step/i },
];

test.beforeEach(async ({ page }) => {
  await page.route(/https:\/\/(www\.)?facebook\.com\//, (route) => route.fulfill({ contentType: "text/html", body: "" }));
});

for (const entry of pages) {
  test(`${entry.path} has a complete responsive page without new forms`, async ({ page }) => {
    const response = await page.goto(entry.path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(entry.heading);
    await expect(page.locator("main form, main input, main textarea, main select")).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${entry.path}$`));
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Brixer|Brand Fixer/);
    const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent() ?? "{}");
    expect(schema["@graph"].some((item: { "@type": string }) => item["@type"] === "BreadcrumbList")).toBe(true);
    const primary = page.locator("main a.bg-secondary").first();
    await expect(primary).toHaveCSS("background-color", "rgb(107, 62, 38)");
    const widths = test.info().project.name === "mobile" ? [320, 375, 640] : [768, 1024, 1440];
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${entry.path} at ${width}px`).toBe(true);
    }
    await expect(page.getByRole("contentinfo").getByRole("link", { name: "Document delivery", exact: true })).toHaveAttribute("href", "/delivery");
  });
}

test("help answers render in HTML, expand with the keyboard and support direct links", async ({ page, request }) => {
  const response = await request.get("/help");
  const html = await response.text();
  expect(html).toContain("A separate delivery request does not prevent access");
  await page.goto("/help");
  const answer = page.locator("#help-half-payment");
  await expect(answer).not.toHaveAttribute("open");
  await answer.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(answer).toHaveAttribute("open");
  await answer.getByRole("link", { name: /^Link to answer:/ }).click();
  await expect(page).toHaveURL(/#help-half-payment$/);
  await page.reload();
  await expect(answer).toHaveAttribute("open");
  await expect(answer.locator("p")).toBeVisible();
  await page.getByRole("navigation", { name: "Help topics" }).getByRole("link", { name: "Payments and account access" }).click();
  await expect(page).toHaveURL(/#payments$/);
});

test("contact and office use existing contact channels without maps or new submissions", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.locator('main a[href^="mailto:"]').first()).toHaveAttribute("href", "mailto:support@brixer.ng");
  await expect(page.locator('main a[href^="tel:"]').first()).toHaveAttribute("href", "tel:+2349074711814");
  await expect(page.locator('main a[href^="https://wa.me/"]').first()).toHaveAttribute("target", "_blank");
  await expect(page.getByRole("link", { name: "Get payment help", exact: true })).toHaveAttribute("href", /text=.*payment/);
  await page.goto("/office");
  await expect(page.locator('iframe[src*="maps"], a[href*="maps.google"], a[href*="google.com/maps"]')).toHaveCount(0);
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async (text: string) => { (window as Window & { copiedAddress?: string }).copiedAddress = text; } } }));
  await page.getByRole("button", { name: "Copy address", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("Address copied.");
  expect(await page.evaluate(() => (window as Window & { copiedAddress?: string }).copiedAddress)).toContain("Office C3 MIB Plaza");
});

test("help answers remain usable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto("/help");
    const answer = page.locator("#help-half-payment");
    await answer.locator("summary").click();
    await expect(answer.locator("p")).toBeVisible();
    await expect(answer.locator("p")).toContainText("fully paid");
  } finally { await context.close(); }
});

test("homepage and service FAQs retain the existing purchase actions", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#faq details")).toHaveCount(10);
  await expect(page.locator("#faq").getByRole("link", { name: "Visit the Help Centre" })).toHaveAttribute("href", "/help");
  await page.goto("/services/business-name");
  await expect(page.getByRole("heading", { name: "What you’ll need", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Add service and review", exact: true })).toBeVisible();
  await expect(page.locator("details").filter({ hasText: "Can I start this service with 50% payment?" })).toHaveCount(1);
  await page.getByRole("button", { name: "Add service and review", exact: true }).click();
  await expect(page).toHaveURL(/\/cart$/);
  await expect(page.getByRole("link", { name: "Cart, 1 items", exact: true })).toBeVisible();
  await page.goto("/grow-your-business");
  await expect(page.locator('article[id="ai-automation"] details')).toHaveCount(2);
  await expect(page.locator('article[id="google-business-listing"] details')).toHaveCount(2);
});
