import { describe, expect, it } from "vitest";
import { buildReviewItems, reviewMarqueeMetrics, tickerSpeed } from "@/lib/review-marquee";
import type { Review } from "@/config/reviews";

const text = (quote: string): Review => ({ quote, customer: "Client", role: "Business owner", initials: "CL" });
const video: Review = { title: "Client video", customer: "Client", provider: "facebook", videoUrl: "https://www.facebook.com/reel/123/" };

describe("review marquee", () => {
  it("keeps every review in order while pairing only neighbouring non-video items", () => {
    const items = [text("one"), text("two"), text("three"), video, text("four"), video, text("five")];
    const grouped = buildReviewItems(items);
    expect(grouped.map((item) => item.type)).toEqual(["not-vid", "not-vid", "vid", "not-vid", "vid", "not-vid"]);
    expect(grouped.flatMap((item) => item.type === "vid" ? [item.data] : item.data)).toEqual(items);
    expect(buildReviewItems([])).toEqual([]);
  });

  it("matches the ticker's physical speed for both seconds and milliseconds", () => {
    expect(tickerSpeed(2400, "30s", 36)).toBe(40);
    expect(tickerSpeed(2400, "30000ms", 36)).toBe(40);
    expect(tickerSpeed(2400, "30s, 1s", 36)).toBe(40);
    for (const duration of ["0s", "none", ""]) expect(tickerSpeed(2400, duration, 36)).toBe(36);
    expect(tickerSpeed(0, "30s", 36)).toBe(36);
  });

  it("includes the seam gap and keeps the viewport filled even with a short sequence", () => {
    for (const viewport of [320, 1440, 3840]) {
      const metrics = reviewMarqueeMetrics(304, 14, viewport, 40);
      expect(metrics.distance).toBe(318);
      expect(metrics.distance / (metrics.duration / 1000)).toBe(40);
      const trackWidth = metrics.copies * 304 + (metrics.copies - 1) * 14;
      expect(trackWidth - metrics.distance).toBeGreaterThanOrEqual(viewport);
    }
    expect(reviewMarqueeMetrics(0, 14, 1440, 40).duration).toBe(0);
  });
});
