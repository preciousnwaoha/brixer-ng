
"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Expand, X } from "lucide-react";

type VideoEmbedProps = {
  url: string;
  title: string;
};

function getEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");

    // YouTube
    if (host === "youtube.com" || host === "m.youtube.com") {
      const id =
        parsed.searchParams.get("v") ||
        parsed.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1];

      return id
        ? `https://www.youtube-nocookie.com/embed/${id}`
        : null;
    }

    if (host === "youtu.be") {
      const id = parsed.pathname.slice(1);

      return id
        ? `https://www.youtube-nocookie.com/embed/${id}`
        : null;
    }

    // Facebook
    if (
      host === "facebook.com" ||
      host === "m.facebook.com"
    ) {
      return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
        url
      )}&show_text=false`;
    }

    // Instagram
    if (host === "instagram.com") {
      const match = parsed.pathname.match(/^\/(?:p|reel|tv)\/([^/]+)/);

      return match
        ? `https://www.instagram.com/${parsed.pathname.split("/")[1]}/${match[1]}/embed`
        : null;
    }

    // TikTok
    if (host === "tiktok.com") {
      const id = parsed.pathname.match(/^\/video\/(\d+)/)?.[1];

      return id
        ? `https://www.tiktok.com/player/v1/${id}`
        : null;
    }

    return null;
  } catch {
    return null;
  }
}

export function VideoEmbed({ url, title }: VideoEmbedProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPreviewInView, setIsPreviewInView] = useState(false);

  const previewRef = useRef<HTMLDivElement>(null);

  const embedUrl = getEmbedUrl(url);

  // Observe whether the preview is visible
  useEffect(() => {
    const preview = previewRef.current;

    if (!preview) return;

    if (!("IntersectionObserver" in window)) {
      setIsPreviewInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsPreviewInView(entry.isIntersecting);
      },
      {
        threshold: 0.01,
      }
    );

    observer.observe(preview);

    return () => observer.disconnect();
  }, []);

  // Lock background scrolling and support Escape key
  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  if (!embedUrl) {
    return (
      <a href={url} target="_blank" rel="noreferrer">
        Watch {title}
      </a>
    );
  }

  return (
    <>
      {/* Normal video preview */}
      <div
        ref={previewRef}
        className="relative flex aspect-[5/5] w-full items-center justify-center overflow-hidden rounded-xl bg-black shadow-lg"
      >
        <div className="relative h-full aspect-[9/16] max-w-full">
          {!isModalOpen && isPreviewInView && (
            <iframe
              src={embedUrl}
              title={title}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              allow="autoplay; encrypted-media; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}
        </div>

        {/* Our custom expand button */}
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          aria-label="Expand video"
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/75 text-white shadow-lg transition hover:scale-105 hover:bg-black"
        >
          <Expand size={19} />
        </button>
      </div>

      {/* Portal modal */}
      {isModalOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[99999] grid place-items-center bg-black/70 p-4 backdrop-blur-xl"
            onClick={() => setIsModalOpen(false)}
          >
            {/* Centred video container */}
            <div
              role="dialog"
              aria-modal="true"
              aria-label={title}
              className="relative aspect-[9/16] w-[min(90vw,calc(85dvh*9/16))] max-h-[85dvh] overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/10"
              onClick={(event) => event.stopPropagation()}
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close video"
                className="absolute right-3 top-3 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-black/75 text-white shadow-lg transition hover:bg-black"
              >
                <X size={22} />
              </button>

              {/* Enlarged embedded video */}
              <iframe
                src={embedUrl}
                title={title}
                className="absolute inset-0 h-full w-full border-0"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
