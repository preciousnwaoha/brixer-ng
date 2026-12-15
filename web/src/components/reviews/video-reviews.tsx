import type { VideoReview } from "@/types";
import { VideoPlayer } from "@/app/videos/video-player";
import ReviewCard from "./review-card";

type VideoReviewCardProps = {
  video: VideoReview;
  duplicate?: boolean;
} & React.ComponentPropsWithoutRef<"li">;

export function VideoReviewCard({ video, duplicate = false, ...props }: VideoReviewCardProps) {
  return (
    <ReviewCard type="vid" {...props} data-video-review className="group relative">
      <div className="relative h-full w-full overflow-hidden bg-primary">
        <VideoPlayer
          provider={video.provider}
          videoUrl={video.videoUrl}
          thumbnail={video.thumbnail}
          title={video.title}
          tabIndex={duplicate ? -1 : undefined}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 -translate-y-full bg-white/85 p-4 opacity-0 backdrop-blur-md transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 motion-reduce:transition-none">
          <h3 className="font-extrabold text-primary">{video.title}</h3>
          <p className="mt-1 text-sm text-muted">{video.customer}</p>
          {video.role && <p className="mt-1 text-xs text-muted">{video.role}</p>}
        </div>
      </div>
    </ReviewCard>
  );
}
