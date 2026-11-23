
"use client";

import { Expand } from "lucide-react";
import { VideoPlayer } from "./video-player";
import { VideoProvider } from "@/types";

type VideoEmbedProps = {
  url: string;
  title: string;
  provider?: VideoProvider;
  isActive?: boolean;
  isExpanded?: boolean;
  shouldLoad?: boolean;
  onToggleExpand?: () => void;
};

export function VideoEmbed({
  url,
  title,
  provider = "facebook",
  isActive = true,
  isExpanded = false,
  shouldLoad = true,
  onToggleExpand,
}: VideoEmbedProps) {
  return (
    <div
      className={`relative mx-auto aspect-[9/16] w-full max-w-[220px] overflow-hidden rounded-xl bg-black shadow-lg ${
        isExpanded ? "ring-2 ring-white/70" : ""
      }`}
    >
      {isActive && shouldLoad && (
        <VideoPlayer
          provider={provider}
          videoUrl={url}
          title={title}
        />
      )}

      {onToggleExpand && isActive && (
        <button
          type="button"
          onClick={onToggleExpand}
          aria-label={isExpanded ? "Shrink video" : "Expand video"}
          aria-pressed={isExpanded}
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/75 text-white shadow-lg transition hover:scale-105 hover:bg-black"
        >
          <Expand size={19} />
        </button>
      )}
    </div>
  );
}
