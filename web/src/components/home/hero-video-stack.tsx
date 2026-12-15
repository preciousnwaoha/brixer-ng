"use client";

import { useState } from "react";
import { RotateCw } from "lucide-react";
import { VideoEmbed } from "@/app/videos/video-embed";

type HeroVideo = {
  url: string;
  title: string;
};

const positions = [
  "z-30 translate-x-0 -translate-y-1 rotate-0 scale-105 opacity-100",
  "z-20 translate-x-20 md:translate-x-30 translate-y-6 md:translate-y-2 rotate-20 md:rotate-16 scale-95 opacity-90 ",
  "z-10 -translate-x-20 md:-translate-x-30 translate-y-6 md:-translate-y-2 -rotate-20 md:-rotate-16 scale-90 opacity-80",
];

export function HeroVideoStack({ videos }: { videos: readonly HeroVideo[] }) {
  const heroVideos = videos.slice(0, 3);
  const [activeVideo, setActiveVideo] = useState(0);

  if (heroVideos.length === 0) return null;

  return (
    <div role="group" aria-label="Business videos" className="flex min-w-0 justify-center px-12 pb-12 pt-6 sm:px-14 lg:py-12 ">
      <div className="relative aspect-[9/16] w-full max-w-[220px] max-sm:max-w-[min(185px,calc((100vw-10rem)/1.7))] md:max-lg:max-w-[200px]">
        {heroVideos.map((video, index) => {
          const position = (index - activeVideo + heroVideos.length) % heroVideos.length;

          return (
            <div
              key={video.url}
              inert={position !== 0}
              aria-hidden={position !== 0}
              className={`absolute inset-0 transition-all duration-500 ease-in-out motion-reduce:transition-none ${positions[position]}`}
            >
              <VideoEmbed url={video.url} title={video.title} />
            </div>
          );
        })}
        {heroVideos.length > 1 && (
          <button
            type="button"
            onClick={() => setActiveVideo((current) => (current + 1) % heroVideos.length)}
            aria-label="Show next video"
            className="absolute -right-3 top-1/2 z-30 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/80 text-white shadow-xl backdrop-blur transition hover:scale-110 hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
          >
            <RotateCw className="size-5" />
          </button>
        )}
      </div>
    </div>
  );
}
