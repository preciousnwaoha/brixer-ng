import { ArrowUpRight } from "lucide-react";
import { VideoEmbed } from "@/app/videos/video-embed";

export function TrustVideo({ video }: { video: { url: string; title: string; caption: string } }) {
  return <figure className="mx-auto w-full max-w-[260px]">
    <VideoEmbed url={video.url} title={video.title} />
    <figcaption className="mx-auto mt-4 max-w-[220px] text-sm leading-6">
      <p>{video.caption}</p>
      <a href={video.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-9 items-center gap-1 font-bold underline-offset-4 hover:underline focus-visible:underline">Watch on Facebook<ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" /></a>
    </figcaption>
  </figure>;
}
