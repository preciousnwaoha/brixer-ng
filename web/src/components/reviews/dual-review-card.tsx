import type { Review } from "@/config/reviews";
import { TextReviewCard } from "./text-reviews";
import { ImageReviewCard } from "./image-reviews";

export default function DualReviewCard({ data }: { data: Review[] }) {
  return (
    <li className="h-full w-76 shrink-0">
      <ul className="flex h-full flex-col gap-2.5 sm:gap-3.5">
        {data.map((item, index) => {
          if ("quote" in item) return <TextReviewCard key={index} review={item} />;
          if ("imgSrc" in item) return <ImageReviewCard key={index} review={item} />;
          return null;
        })}
      </ul>
    </li>
  );
}
