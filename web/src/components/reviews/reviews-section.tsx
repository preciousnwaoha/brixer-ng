
"use client";

import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Review, reviews } from "@/config/reviews";
import { VideoReview } from "@/types";
import { VideoReviewCard } from "@/components/reviews/video-reviews";
import DualReviewCard from "./dual-review-card";

// The cards to display in one complete sequence.
type ReviewDisplayItem =
  | { type: "vid"; data: VideoReview }
  | { type: "not-vid"; data: Review[] };

// Group non-video reviews in pairs, keeping the original order.
function buildReviewItems(items: Review[]): ReviewDisplayItem[] {
  const result: ReviewDisplayItem[] = [];
  let pending: Review[] = [];

  const flushPending = () => {
    if (pending.length > 0) {
      result.push({
        type: "not-vid",
        data: pending,
      });

      pending = [];
    }
  };

  items.forEach((item) => {
    if ("videoUrl" in item) {
      flushPending();

      result.push({
        type: "vid",
        data: item,
      });
    } else {
      pending.push(item);

      if (pending.length === 2) {
        flushPending();
      }
    }
  });

  flushPending();

  return result;
}

export function ReviewsSection() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLUListElement>(null);

  // Track the currently expanded video.
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const activeVideoRef = useRef<string | null>(null);

  const displayItems = buildReviewItems(reviews);

  // Handle video selection and expansion.
  const handleVideoPointerDown = (cardId: string) => {
    const nextId =
      activeVideoRef.current === cardId ? null : cardId;

    activeVideoRef.current = nextId;
    setActiveVideoId(nextId);
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const firstGroup = firstGroupRef.current;

    if (!viewport || !track || !firstGroup) return;

    // Respect the user's reduced-motion preference.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frameId = 0;
    let lastTime = 0;
    let cycleWidth = 0;
    let isManuallyScrolling = false;
    let resumeTimer: ReturnType<typeof setTimeout> | undefined;

    const speed = 36;

    // Measure one complete review sequence.
    const measureCycle = () => {
      const styles = window.getComputedStyle(track);
      const gap = parseFloat(styles.columnGap) || 0;

      cycleWidth = firstGroup.getBoundingClientRect().width + gap;
    };

    // Pause automatic scrolling.
    const pauseForInteraction = () => {
      isManuallyScrolling = true;

      if (resumeTimer) {
        clearTimeout(resumeTimer);
      }
    };

    // Resume after interaction.
    const scheduleResume = () => {
      if (resumeTimer) {
        clearTimeout(resumeTimer);
      }

      resumeTimer = setTimeout(() => {
        // Don't resume while a video is expanded.
        if (activeVideoRef.current) return;

        isManuallyScrolling = false;
        lastTime = 0;
      }, 1600);
    };

    // Reset the expanded video.
    const resetActiveVideo = () => {
      activeVideoRef.current = null;
      setActiveVideoId(null);
    };

    // Detect pointer interaction inside the review section.
    const handlePointerDown = (event: PointerEvent) => {
      pauseForInteraction();

      const target = event.target;

      if (
        !(target instanceof Element) ||
        !target.closest("[data-video-review]")
      ) {
        resetActiveVideo();
      }
    };

    // Handle manual scrolling.
    const handleScroll = () => {
      if (!isManuallyScrolling) return;

      resetActiveVideo();

      if (cycleWidth > 0 && viewport.scrollLeft >= cycleWidth) {
        viewport.scrollLeft %= cycleWidth;
      }

      scheduleResume();
    };

    // Handle mouse wheel and touchpad scrolling.
    const handleWheel = () => {
      resetActiveVideo();
      pauseForInteraction();
      scheduleResume();
    };

    // Resume after pointer release, unless a video is expanded.
    const handlePointerUp = () => {
      if (activeVideoRef.current) return;

      if (isManuallyScrolling) {
        scheduleResume();
      }
    };

    // Handle keyboard scrolling.
    const handleKeyDown = () => {
      resetActiveVideo();
      pauseForInteraction();
      scheduleResume();
    };

    // Continuous automatic scrolling.
    const animate = (time: number) => {
      if (!lastTime) lastTime = time;

      const delta = Math.min((time - lastTime) / 1000, 0.05);

      lastTime = time;

      if (
        !isManuallyScrolling &&
        !activeVideoRef.current &&
        cycleWidth > 0
      ) {
        const nextPosition = viewport.scrollLeft + speed * delta;

        viewport.scrollLeft =
          nextPosition >= cycleWidth
            ? nextPosition % cycleWidth
            : nextPosition;
      }

      frameId = requestAnimationFrame(animate);
    };

    // Initial measurement.
    measureCycle();

    // Recalculate when content dimensions change.
    const resizeObserver = new ResizeObserver(measureCycle);

    resizeObserver.observe(firstGroup);
    resizeObserver.observe(track);

    // Event listeners.
    viewport.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    viewport.addEventListener("wheel", handleWheel, {
      passive: true,
    });

    viewport.addEventListener("pointerdown", handlePointerDown);
    viewport.addEventListener("keydown", handleKeyDown);

    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    // Start animation.
    frameId = requestAnimationFrame(animate);

    // Cleanup.
    return () => {
      cancelAnimationFrame(frameId);

      if (resumeTimer) {
        clearTimeout(resumeTimer);
      }

      resizeObserver.disconnect();

      viewport.removeEventListener("scroll", handleScroll);
      viewport.removeEventListener("wheel", handleWheel);
      viewport.removeEventListener("pointerdown", handlePointerDown);
      viewport.removeEventListener("keydown", handleKeyDown);

      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, []);

  if (reviews.length === 0) return null;

  // Build the review sequence once, then duplicate it.
  return (
    <section id="reviews" className="py-16 sm:py-16">
      <div className="shell-">
        <SectionHeading
          eyebrow="Client stories"
          title="Real results from real business owners."
          align="center"
        />

        {/* Scrollable viewport */}
        <div
          ref={viewportRef}
          className="mt-12 w-full overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Client reviews"
          tabIndex={0}
        >
          {/* Animation track */}
          <div
            ref={trackRef}
            className="flex h-100 w-max items-stretch gap-2.5 sm:gap-3.5"
          >
            {[false, true].map((isDuplicate) => (
              <ul
                key={isDuplicate ? "duplicate" : "original"}
                ref={!isDuplicate ? firstGroupRef : undefined}
                aria-hidden={isDuplicate}
                className="flex h-full w-max items-stretch gap-2.5 sm:gap-3.5"
              >
                {displayItems.map((item, index) => {
                  const copy = isDuplicate ? "loop" : "first";

                  if (item.type === "vid") {
                    const cardId = `${copy}-${index}`;

                    return (
                      <VideoReviewCard
                        key={cardId}
                        video={item.data}
                        cardId={cardId}
                        isExpanded={activeVideoId === cardId}
                        onVideoPointerDown={handleVideoPointerDown}
                        aria-hidden={isDuplicate}
                      />
                    );
                  }

                  return (
                    <DualReviewCard
                      key={`${copy}-${index}`}
                      data={item.data}
                      ariaText={copy}
                    />
                  );
                })}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
