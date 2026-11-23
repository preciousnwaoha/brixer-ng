
import { ImageReview } from "@/types";
import Image from "next/image";
import ReviewCard from "./review-card";

export function ImageReviewCard({
  review,
  ...props
}: {
  review: ImageReview;
} & React.ComponentPropsWithoutRef<"article">) {
  return (
    <ReviewCard type="img" {...props}>
      <div className="group relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={review.imgSrc}
          alt={review.alt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 340px"
        />

        {/* Hover information */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-white/70 p-5 opacity-0 backdrop-blur-md transition-all duration-300 ease-in-out group-hover:translate-y-0 group-hover:opacity-100">
          <h3 className="font-extrabold text-primary">
            {review.title}
          </h3>

          <p className="mt-1 text-sm text-muted">
            {review.customer}
          </p>

          {review.role && (
            <p className="mt-1 text-xs text-muted">
              {review.role}
            </p>
          )}
        </div>
      </div>
    </ReviewCard>
  );
}
