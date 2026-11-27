
import { VideoReview } from "@/types";
import { X } from "lucide-react";
import { VideoPlayer } from "@/app/videos/video-player";
import ReviewCard from "./review-card";

type VideoReviewCardProps = {
  video: VideoReview;
  cardId: string;
  isExpanded: boolean;
  onVideoPointerDown: (cardId: string) => void;
} & React.ComponentPropsWithoutRef<"li">;

export function VideoReviewCard({
  video,
  cardId,
  isExpanded,
  onVideoPointerDown,
  ...props
}: VideoReviewCardProps) {
  return (
    <ReviewCard
      type="vid"
      {...props}
      className={`relative transition-all duration-300 ease-in-out ${
        isExpanded
          ? "z-20 scale-[1.04] shadow-2xl"
          : "z-0 scale-100"
      }`}
    >
      <div
        data-video-review
        className="group relative aspect-video w-full overflow-hidden bg-primary"
      >
        <VideoPlayer
          provider={video.provider}
          videoUrl={video.videoUrl}
          thumbnail={video.thumbnail}
          title={video.title}
        />

        {/* Hover information bar */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-white/70 p-4 opacity-0 backdrop-blur-md transition-all duration-300 ease-in-out group-hover:translate-y-0 group-hover:opacity-100">
          <h3 className="font-extrabold text-primary">
            {video.title}
          </h3>

          <p className="mt-1 text-sm text-muted">
            {video.customer}
          </p>

          {video.role && (
            <p className="mt-1 text-xs text-muted">
              {video.role}
            </p>
          )}
        </div>
      </div>

      {!isExpanded && (
        <button
          type="button"
          onClick={() => onVideoPointerDown(cardId)}
          aria-label={`Expand ${video.title}`}
          className="absolute inset-0 z-10 cursor-pointer"
        />
      )}

      {isExpanded && (
        <button
          type="button"
          onClick={() => onVideoPointerDown(cardId)}
          aria-label="Close expanded video"
          className="absolute right-1 top-45 z-20 grid size-9 place-items-center rounded-full bg-black/75 text-white shadow-lg transition hover:bg-black focus-visible:outline-2 focus-visible:outline-white"
        >
          <X size={20} />
        </button>
      )}
    </ReviewCard>
  );
}
