import { TextReview } from "@/types";
import { Quote, Star } from "lucide-react";
import ReviewCard from "./review-card";

export function TextReviewCard({
  review,
  ...props
}: {
  review: TextReview;
} & React.ComponentPropsWithoutRef<"article">) {
  return (
    <ReviewCard
      type="txt"
      className=" relative flex flex-col border border-alt-sage/25 bg-alt-mint p-3 shadow-lg"
    >
      <div className="flex items-center mb-3 justify-between">

        <div className="flex gap-0.5 text-amber-500">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className="size-3.5" fill="currentColor" />
          ))}
        </div>

        <Quote className=" mt:9 grid size-5 text-alt-sage" fill="currentColor" />
        
      </div>
      
      <footer className=" flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-xs font-extrabold text-white">
          {review.initials}
        </span>

        <div className="min-w-0">
          <p className="text-xs font-extrabold text-primary">
            {review.customer}
          </p>
          <p className="text-xs text-muted">{review.role}</p>
        </div>
      </footer>


      <blockquote className=" flex-1 shrink break-words text-[14px] leading-7 text-ink">
        {review.quote}
      </blockquote>

    </ReviewCard>
  );
}
