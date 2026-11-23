"use client";

import { useEffect, useRef } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Review, reviews } from "@/config/reviews";
import { VideoReviewCard } from "@/components/reviews/video-reviews";
import { VideoReview } from "@/types";
import DualReviewCard from "./dual-review-card";

export function ReviewsSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;

    if (!track || reviews.length === 0) return;

    let frameId = 0;
    let lastTime = 0;
    let cycleWidth = 0;
    let scrollPosition = track.scrollLeft;
    let isManuallyScrolling = false;
    let resumeTimer: ReturnType<typeof setTimeout> | undefined;

    // Measure the width of one complete review sequence.
    const measureCycle = () => {
      const content = track.firstElementChild;

      if (!content) return;

      const firstCard = content.children[0]?.getBoundingClientRect();

      const secondCopy =
        content.children[reviews.length]?.getBoundingClientRect();

      if (firstCard && secondCopy) {
        cycleWidth = secondCopy.left - firstCard.left;
      }
    };

    // Resume automatic scrolling after user interaction.
    const scheduleResume = () => {
      if (resumeTimer) clearTimeout(resumeTimer);

      resumeTimer = setTimeout(() => {
        scrollPosition = track.scrollLeft;
        isManuallyScrolling = false;
        lastTime = 0;
      }, 1600);
    };

    const pauseForInteraction = () => {
      isManuallyScrolling = true;

      if (resumeTimer) clearTimeout(resumeTimer);
    };

    // Handle manual scrolling.
    const handleScroll = () => {
      if (!isManuallyScrolling) return;

      scrollPosition = track.scrollLeft;

      if (cycleWidth > 0 && scrollPosition >= cycleWidth) {
        track.scrollLeft -= cycleWidth;
        scrollPosition = track.scrollLeft;
      }

      scheduleResume();
    };

    // Handle mouse wheel interaction.
    const handleWheel = () => {
      pauseForInteraction();
      scheduleResume();
    };

    const handlePointerUp = () => {
      if (isManuallyScrolling) scheduleResume();
    };

    // Automatic infinite scrolling.
    const animate = (time: number) => {
      if (!lastTime) lastTime = time;

      const delta = Math.min((time - lastTime) / 1000, 0.05);

      lastTime = time;

      if (!isManuallyScrolling && cycleWidth > 0) {
        scrollPosition += 36 * delta;

        if (scrollPosition >= cycleWidth) {
          scrollPosition -= cycleWidth;
        }

        track.scrollLeft = scrollPosition;
      }

      frameId = requestAnimationFrame(animate);
    };

    // Initial measurement.
    measureCycle();

    // Recalculate when the container or its content changes size.
    const resizeObserver = new ResizeObserver(measureCycle);

    resizeObserver.observe(track);

    if (track.firstElementChild) {
      resizeObserver.observe(track.firstElementChild);
    }

    // Event listeners.
    track.addEventListener("scroll", handleScroll, { passive: true });
    track.addEventListener("wheel", handleWheel, { passive: true });
    track.addEventListener("pointerdown", pauseForInteraction);
    track.addEventListener("keydown", pauseForInteraction);

    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    // Start animation.
    frameId = requestAnimationFrame(animate);

    // Cleanup.
    return () => {
      cancelAnimationFrame(frameId);

      if (resumeTimer) clearTimeout(resumeTimer);

      resizeObserver.disconnect();

      track.removeEventListener("scroll", handleScroll);
      track.removeEventListener("wheel", handleWheel);
      track.removeEventListener("pointerdown", pauseForInteraction);
      track.removeEventListener("keydown", pauseForInteraction);

      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, []);

  if (reviews.length === 0) return null;

  // Duplicate reviews for seamless looping.
  const loopedReviews = [...reviews, ...reviews];

  //cards stack
  let hasStored: number = 0;
  const newList: {
    type: "vid" | "not-vid";
    data: Review | Review[];
  }[] = [];
  const dualItemHolder = [];
  const newListCreator = loopedReviews.forEach((item, index) => {
    if (Object.hasOwn(item, "videoUrl")) {
      newList.push({
        type: "vid",
        data: item,
      });
    } else {
      if (hasStored === 0) {
        newList.push({
          type: "not-vid",
          data: [item],
        });
        hasStored = 1;
      } else if (hasStored === 1) {
        const lastData = newList?.[newList.length - 1]?.data;

        if (Array.isArray(lastData)) {
          lastData.push(item);
        }
        hasStored = 2;
      } else {
        hasStored = 1;
        newList.push({
          type: "not-vid",
          data: [item],
        });
      }
    }
  });

  return (
    <section id="reviews" className=" py-16 sm:py-16 ">
      <div className="shell-">
        <SectionHeading
          eyebrow="Client stories"
          title="Real results from real business owners."
          align="center"
        />

        <div
          ref={trackRef}
          className="w-full overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden mt-12 "
          aria-label="Client reviews"
          tabIndex={0}
        >
          <ul className="flex gap-2.5 sm:gap-3.5 items-stretch w-max h-100">
            {newList.map((item, index) => {
              const copy = index < reviews.length ? "first" : "loop";

              if (item.type === "vid") {
                return (
                  <VideoReviewCard
                    key={index}
                    video={item.data as VideoReview}
                    aria-hidden={copy === "loop"}
                  />
                );
              }

              if (item.type === "not-vid") {
                return (
                  <DualReviewCard
                    key={index}
                    data={item.data as Review[]}
                    ariaText={copy}
                  />
                );
              }

              return null;
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
