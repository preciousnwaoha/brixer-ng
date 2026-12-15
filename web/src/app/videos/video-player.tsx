import { VideoProvider } from "@/types";

interface VideoPlayerProps {
  provider: VideoProvider;
  videoUrl: string;
  thumbnail?: string;
  title: string;
  tabIndex?: number;
}

function getEmbedUrl(
  provider: VideoProvider,
  videoUrl: string
): string | null {
  try {
    const url = new URL(videoUrl);
    const hostname = url.hostname.replace(/^www\./, "");

    switch (provider) {
      case "youtube": {
        let videoId = "";

        if (hostname === "youtu.be") {
          videoId = url.pathname.slice(1);
        } else if (
          hostname === "youtube.com" ||
          hostname === "m.youtube.com"
        ) {
          videoId =
            url.searchParams.get("v") ||
            url.pathname.split("/").filter(Boolean).pop() ||
            "";
        }

        if (!videoId || videoId === "embed") return null;

        return `https://www.youtube.com/embed/${videoId}`;
      }

      case "vimeo": {
        const videoId = url.pathname
          .split("/")
          .filter(Boolean)
          .pop();

        if (!videoId || !/^\d+$/.test(videoId)) return null;

        return `https://player.vimeo.com/video/${videoId}`;
      }

      case "facebook": {
        return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
          videoUrl
        )}&show_text=false`;
      }

      case "instagram": {
        const match = url.pathname.match(
          /\/(reel|p|tv)\/([^/]+)/
        );

        if (!match) return null;

        return `https://www.instagram.com/${match[1]}/${match[2]}/embed`;
      }

      case "tiktok": {
        const match = url.pathname.match(/\/video\/(\d+)/);

        if (!match) return null;

        return `https://www.tiktok.com/player/v1/${match[1]}`;
      }

      default:
        return null;
    }
  } catch {
    return null;
  }
}

export function VideoPlayer({
  provider,
  videoUrl,
  thumbnail,
  title,
  tabIndex,
}: VideoPlayerProps) {
  if (provider === "direct") {
    return (
      <video
        tabIndex={tabIndex}
        controls
        playsInline
        preload="metadata"
        poster={thumbnail}
        className="h-full w-full object-cover"
      >
        <source src={videoUrl} />
        Your browser does not support video playback.
      </video>
    );
  }

  const embedUrl = getEmbedUrl(provider, videoUrl);

  if (!embedUrl) {
    return (
      <div className="grid h-full place-items-center bg-primary p-5 text-center text-white">
        <div>
          <p className="font-semibold">Video unavailable</p>
          <a
            tabIndex={tabIndex}
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm underline"
          >
            Watch original video
          </a>
        </div>
      </div>
    );
  }

  return (
    <iframe
      tabIndex={tabIndex}
      src={embedUrl}
      title={title}
      className="h-full w-full border-0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}
