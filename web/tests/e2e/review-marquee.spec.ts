import { expect, test, type Page } from "@playwright/test";

const player = `<!doctype html><html><head><style>html,body{margin:0;height:100%;background:#17201c}button{width:100%;height:100%;border:0;background:transparent;color:white}</style></head><body><button>Play video</button></body></html>`;
const trackSelector = ".reviews-marquee-track";

async function openReviews(page: Page) {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator(trackSelector)).toHaveAttribute("data-ready", "true");
  await page.locator("#reviews").scrollIntoViewIfNeeded();
}

async function playState(page: Page) {
  return page.locator(trackSelector).evaluate((track) => track.getAnimations()[0]?.playState ?? "none");
}

async function position(page: Page) {
  return page.locator(trackSelector).evaluate((track) => new DOMMatrixReadOnly(getComputedStyle(track).transform).m41);
}

async function showVideo(page: Page, copy = 0) {
  await page.locator(trackSelector).evaluate((track, copy) => {
    const card = track.querySelector<HTMLElement>(`[data-review-copy="${copy}"] [data-video-review]`)!;
    const animation = track.getAnimations()[0];
    const distance = parseFloat((track as HTMLElement).style.getPropertyValue("--reviews-distance"));
    const duration = Number(animation.effect!.getTiming().duration);
    const offset = copy === 0 ? card.offsetLeft - 20 : distance - 100;
    animation.currentTime = offset / distance * duration;
  }, copy);
  return page.locator(`[data-review-copy="${copy}"] [data-video-review]`).first();
}

test.beforeEach(async ({ page }) => {
  await page.route(/https:\/\/(www\.)?(facebook\.com|youtube\.com|tiktok\.com)\//, (route) => route.fulfill({ contentType: "text/html", body: player }));
});

test("reviews travel left at the ticker's speed across breakpoints without carousel controls", async ({ page }) => {
  await openReviews(page);
  for (const width of [320, 375, 640, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await expect.poll(async () => page.locator(trackSelector).evaluate((track) => {
      const ticker = document.querySelector<HTMLElement>("[data-activity-ticker-track]")!;
      const speed = ticker.getBoundingClientRect().width / 2 / parseFloat(getComputedStyle(ticker).animationDuration);
      const distance = parseFloat((track as HTMLElement).style.getPropertyValue("--reviews-distance"));
      const duration = Number(track.getAnimations()[0].effect!.getTiming().duration) / 1000;
      return Math.abs(distance / duration - speed);
    })).toBeLessThan(0.05);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
  await page.mouse.move(0, 0);
  const movement = await page.evaluate(async () => {
    const ticker = document.querySelector<HTMLElement>("[data-activity-ticker-track]")!;
    const track = document.querySelector<HTMLElement>(".reviews-marquee-track")!;
    const x = (node: Element) => new DOMMatrixReadOnly(getComputedStyle(node).transform).m41;
    const a = [x(ticker), x(track), performance.now()];
    await new Promise((resolve) => setTimeout(resolve, 650));
    return { ticker: a[0] - x(ticker), reviews: a[1] - x(track), elapsed: performance.now() - a[2] };
  });
  expect(movement.reviews).toBeGreaterThan(10);
  expect(Math.abs(movement.reviews - movement.ticker)).toBeLessThan(1.5);
  await expect(page.locator("#reviews button")).toHaveCount(0);
  await expect(page.locator("#reviews").getByRole("link", { name: "See services" })).toHaveAttribute("href", "/#services");
  await expect(page.locator('[data-review-copy="1"]')).toHaveAttribute("aria-hidden", "true");
  const duplicateFrames = page.locator('[data-review-copy="1"] iframe');
  for (const frame of await duplicateFrames.all()) await expect(frame).toHaveAttribute("tabindex", "-1");
});

test("the repeated sequence stays aligned before, after and beyond the loop boundary", async ({ page }) => {
  await openReviews(page);
  const seam = await page.locator(trackSelector).evaluate((track) => {
    const animation = track.getAnimations()[0];
    const duration = Number(animation.effect!.getTiming().duration);
    const distance = parseFloat((track as HTMLElement).style.getPropertyValue("--reviews-distance"));
    animation.pause();
    animation.currentTime = duration - 50;
    const before = track.querySelector('[data-review-copy="1"]')!.firstElementChild!.getBoundingClientRect().left;
    const filled = track.getBoundingClientRect().right >= track.parentElement!.getBoundingClientRect().right;
    animation.currentTime = duration + 50;
    const after = track.querySelector('[data-review-copy="0"]')!.firstElementChild!.getBoundingClientRect().left;
    animation.currentTime = duration * 3 + 50;
    const repeated = track.querySelector('[data-review-copy="0"]')!.firstElementChild!.getBoundingClientRect().left;
    return { before, after, repeated, filled, expected: distance / duration * 100 };
  });
  expect(seam.filled).toBe(true);
  expect(Math.abs((seam.before - seam.after) - seam.expected)).toBeLessThan(0.1);
  expect(Math.abs(seam.after - seam.repeated)).toBeLessThan(0.1);
});

test("hovering a video or its iframe pauses immediately and leaving resumes, including duplicates", async ({ page, isMobile }) => {
  test.skip(isMobile, "Hover is covered on the desktop project.");
  await page.setViewportSize({ width: 1440, height: 1000 });
  await openReviews(page);
  for (const copy of [0, 1]) {
    const card = await showVideo(page, copy);
    const frame = card.locator("iframe");
    const box = (await frame.boundingBox())!;
    await page.mouse.move(box.x + 100, box.y + 200);
    await expect.poll(() => playState(page)).toBe("paused");
    const paused = await position(page);
    await page.waitForTimeout(180);
    expect(Math.abs((await position(page)) - paused)).toBeLessThan(0.1);
    await frame.contentFrame().locator("button").click();
    await page.mouse.move(0, 0);
    await expect.poll(() => playState(page)).toBe("running");
    const resumed = await position(page);
    await page.waitForTimeout(180);
    expect(Math.abs((await position(page)) - resumed)).toBeGreaterThan(2);
  }
  await page.mouse.move(0, 0);
  await page.locator(trackSelector).evaluate((track) => { track.getAnimations()[0].currentTime = 0; });
  const text = (await page.locator('[data-review-copy="0"] > li').first().boundingBox())!;
  await page.mouse.move(text.x + 100, text.y + 100);
  await expect.poll(() => playState(page)).toBe("running");
});

test("touching an embedded video pauses until tapping outside it", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Touch is covered on the mobile project.");
  await page.setViewportSize({ width: 393, height: 1000 });
  await openReviews(page);
  const card = await showVideo(page);
  await card.locator("iframe").contentFrame().locator("button").tap();
  await expect(page.locator(trackSelector)).toHaveAttribute("data-paused", "true");
  const paused = await position(page);
  await page.waitForTimeout(180);
  expect(Math.abs((await position(page)) - paused)).toBeLessThan(0.1);
  await page.getByRole("heading", { name: "Real results from real business owners.", exact: true }).tap();
  await expect.poll(() => playState(page)).toBe("running");
  await expect(page.locator(trackSelector)).toHaveAttribute("data-paused", "false");
});

test("keyboard video focus pauses without trapping the marquee after focus leaves", async ({ page, isMobile }) => {
  test.skip(isMobile, "Keyboard navigation is covered on desktop.");
  await page.setViewportSize({ width: 1440, height: 1000 });
  await openReviews(page);
  await page.mouse.move(0, 0);
  await page.getByRole("region", { name: "Client reviews", exact: true }).focus();
  await page.keyboard.press("Tab");
  await expect(page.locator(trackSelector)).toHaveAttribute("data-paused", "true");
  await expect.poll(() => playState(page)).toBe("paused");
  await page.locator("#reviews").getByRole("link", { name: "See services" }).focus();
  await expect.poll(() => playState(page)).toBe("running");
});

test("reduced motion uses one manually scrollable sequence and responds to preference changes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const track = page.locator(trackSelector);
  const viewport = page.getByRole("region", { name: "Client reviews", exact: true });
  await expect(viewport).toHaveAttribute("data-animated", "false");
  await expect(page.locator("[data-review-copy]")).toHaveCount(1);
  await expect(viewport).toHaveCSS("overflow-x", "auto");
  expect(await track.evaluate((node) => node.getAnimations().length)).toBe(0);
  await viewport.evaluate((node) => { node.scrollLeft = 200; });
  const offset = await viewport.evaluate((node) => node.scrollLeft);
  await page.waitForTimeout(180);
  expect(await viewport.evaluate((node) => node.scrollLeft)).toBe(offset);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(track).toHaveAttribute("data-ready", "true");
  await expect.poll(() => playState(page)).toBe("running");
});
