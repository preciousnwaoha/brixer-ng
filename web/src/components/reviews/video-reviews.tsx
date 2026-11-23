import { VideoReview } from "@/types";
import ReviewCard from "./review-card";
import { VideoPlayer } from "@/app/videos/video-player";

export function VideoReviewCard({
  video,
  ...props
}: {
  video: VideoReview;
} & React.ComponentPropsWithoutRef<"article">) {
  return (
    <ReviewCard type="vid" {...props}>
      <div className="group relative aspect-video overflow-hidden bg-primary">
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
    </ReviewCard>
  );
}