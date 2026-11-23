import { Review } from "@/config/reviews";
import { TextReviewCard } from "./text-reviews";
import { ImageReviewCard } from "./image-reviews";
import { ImageReview, TextReview } from "@/types";

const DualReviewCard = ({ data, ariaText }: { data: Review[], ariaText: string }) => {
  return (
    <div className="flex flex-col gap-2.5 sm:gap-3.5 h-full " aria-hidden={ariaText === "loop"} >
      {data.map((item, index) => {
        if (Object.hasOwn(item, "quote")) {
          return (
            <TextReviewCard
              key={index}
              review={item as TextReview}
              
            />
          );
        }
        if (Object.hasOwn(item, "imgSrc")) {
          return (
            <ImageReviewCard
              key={index}
              review={item as ImageReview}
           
            />
          );
        }
      })}
    </div>
  );
};

export default DualReviewCard;
