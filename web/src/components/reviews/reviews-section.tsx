"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { reviews } from "@/config/reviews";
import { buildReviewItems } from "@/lib/review-marquee";
import { VideoReviewCard } from "./video-reviews";
import { useReviewMarquee } from "./use-review-marquee";
import DualReviewCard from "./dual-review-card";

const displayItems = buildReviewItems(reviews);

export function ReviewsSection() {
  const { viewportRef, trackRef, firstGroupRef, copies } = useReviewMarquee();
  if (!displayItems.length) return null;

  return (
    <section id="reviews" className="py-16 sm:py-16">
      <SectionHeading title="Real results from real business owners." align="center" />
      <div
        ref={viewportRef}
        data-reviews-viewport
        role="region"
        aria-label="Client reviews"
        tabIndex={0}
        className="mt-12 w-full overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-auto py-4 [scrollbar-width:none] data-[animated=true]:overflow-x-hidden motion-reduce:overflow-x-auto [&::-webkit-scrollbar]:hidden"
      >
        <div ref={trackRef} className="reviews-marquee-track relative flex h-120 w-max items-stretch gap-2.5 sm:h-140 sm:gap-3.5">
          {Array.from({ length: copies }, (_, copy) => (
            <ul
              key={copy}
              ref={copy === 0 ? firstGroupRef : undefined}
              data-review-copy={copy}
              aria-hidden={copy > 0 ? true : undefined}
              className="flex h-full w-max shrink-0 items-stretch gap-2.5 sm:gap-3.5"
            >
              {displayItems.map((item, index) => item.type === "vid" ? (
                <VideoReviewCard key={index} video={item.data} duplicate={copy > 0} />
              ) : (
                <DualReviewCard key={index} data={item.data} />
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="shell mt-8 flex justify-center">
        <Button href="/#services" className="px-4 sm:px-7">
          See services <ArrowRight aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </section>
  );
}
