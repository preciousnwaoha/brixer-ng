import type { Review } from "@/config/reviews";
import type { VideoReview } from "@/types";

export type ReviewDisplayItem =
  | { type: "vid"; data: VideoReview }
  | { type: "not-vid"; data: Review[] };

export function buildReviewItems(items: readonly Review[]): ReviewDisplayItem[] {
  const result: ReviewDisplayItem[] = [];
  let pending: Review[] = [];
  const flush = () => {
    if (pending.length) result.push({ type: "not-vid", data: pending });
    pending = [];
  };
  for (const item of items) {
    if ("videoUrl" in item) {
      flush();
      result.push({ type: "vid", data: item });
    } else {
      pending.push(item);
      if (pending.length === 2) flush();
    }
  }
  flush();
  return result;
}

export function tickerSpeed(width: number, duration: string, fallback: number) {
  const firstDuration = duration.split(",")[0].trim();
  const seconds = parseFloat(firstDuration) / (firstDuration.endsWith("ms") ? 1000 : 1);
  const speed = width / 2 / seconds;
  return Number.isFinite(speed) && speed > 0 ? speed : fallback;
}

export function reviewMarqueeMetrics(groupWidth: number, gap: number, viewportWidth: number, speed: number) {
  const distance = groupWidth + gap;
  if (groupWidth <= 0 || speed <= 0) return { distance: 0, duration: 0, copies: 2 };
  return {
    distance,
    duration: distance / speed * 1000,
    copies: Math.max(2, Math.ceil(viewportWidth / distance) + 1),
  };
}
