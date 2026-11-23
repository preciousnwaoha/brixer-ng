
"use client";

import { useState } from "react";
import { ArrowRight, Sparkles, RotateCw, BadgeCheck, Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProgressTracker } from "@/components/orders/progress-tracker";
import { VideoEmbed } from "@/app/videos/video-embed";
import { videos } from "@/config/site";

export function Hero() {
  // Get the first three videos
  const heroVideos = videos.slice(0, 3);

  // Track which video is currently in front
  const [activeVideo, setActiveVideo] = useState(0);

  // Bring the next video to the front
  const nextVideo = () => {
    setActiveVideo((current) => (current + 1) % heroVideos.length);
  };

  return (
    <section className="noise relative overflow-hidden bg-[radial-gradient(circle_at_88%_8%,rgba(82,183,136,.17),transparent_30%),linear-gradient(135deg,#f4faf7_0%,#fff_55%,#f8efea_100%)] py-6 md:py-8 sm:py-12 lg:py-10">

      <div className="shell grid items-center gap-16 lg:grid-cols-[.9fr_1.1fr]">

        {/* LEFT SIDE */}
        <div className="relative z-10">

          {/* Heading and mobile video */}
          <div className="mt-0 grid grid-cols-[minmax(0,1fr)_185px] items-center gap-1 sm:grid-cols-[minmax(0,1fr)_280px] md:items-start md:grid-cols-[minmax(0,1fr)_310px] lg:block">

            {/* Main heading */}
            <div className="hero-text-enter text-balance text-[clamp(3rem,7vw,6rem)] text-primary px-1 lg:px-9 md:px-9 lg:text-[clamp(5rem,4vw,4rem)]">

              <span className="inline-flex items-center gap-2 rounded-full border border-alt-sage/50 bg-white/70 px-2 py-2 text-[clamp(8px,1.4vw,12px)] font-extrabold text-primary shadow-sm">
                <Sparkles className="size-3 text-alt-sage" />
                Business compliance beautifully handled
              </span>

              <h1 className="display-title font-black leading-[.88]">
                <span className="hero-word-window">
                  <span className="hero-word-track">
                    <span className="text-secondary">Register</span>
                    <span className="text-secondary">Protect</span>
                    <span className="text-secondary">Grow</span>
                  </span>
                </span>

                <span className="block">
                  <span className="block pt-2 lg:px-8 md:px-8">Your</span>
                  <span className="block pt-4 lg:px-18 md:px-18">Business.</span>
                </span>
              </h1>

              {/* Description */}
              <div className="mt-7 mb-2">
                <p className="max-w-xl text-sm leading-7 text-muted sm:text-lg sm:leading-8">
                  We handle CAC registration, trademark, tax compliance, and corporate banking, so you don't have a headache.
                </p>
              </div>

              {/* Action buttons */}
              <div className="col-span-full mt-1 flex flex-wrap items-center gap-2 sm:gap-3">

                <Button href="/#services" className="shrink-0 whitespace-nowrap px-4 sm:px-7">
                  Browse services <ArrowRight className="size-4" />
                </Button>

                <Button href="/dashboard" variant="outline" className="shrink-0 whitespace-nowrap px-4 sm:px-6">
                  See dashboard
                </Button>

              </div>
            </div>

            {/* Mobile-only stacked videos */}
            {heroVideos.length > 0 && (
              <div className="flex w-full -translate-x-3 sm:-translate-x-5 md:-translate-x-11 lg:hidden">

                {/* Video stack */}
                <div className="relative aspect-[9/16] w-full">

                {heroVideos.map((video, index) => {
                  const position = (index - activeVideo + heroVideos.length) % heroVideos.length;

                  const positions = [
                    "z-30 translate-x-3 -translate-y-1 -rotate-0 scale-100 opacity-100",
                    "z-20 translate-x-6 translate-y-2 rotate-12 scale-95 opacity-90",
                    "z-10 -translate-x-3 translate-y-4 -rotate-12 scale-90 opacity-80",
                  ];

                  return (
                    <div
                      key={video.url}
                      className={`absolute inset-0 transition-all duration-500 ease-in-out ${positions[position]}`}
                    >
                      <VideoEmbed
                        url={video.url}
                        title={video.title}
                      />
                    </div>
                  );
                })}

                  {/* Rotate button */}
                  {heroVideos.length > 1 && (
                    <button
                      type="button"
                      onClick={nextVideo}
                      aria-label="Show next video"
                      className="absolute -right-3 top-1/2 z-30 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/80 text-white shadow-xl backdrop-blur transition hover:scale-110 hover:bg-black"
                    >
                      <RotateCw className="size-5" />
                    </button>
                  )}

                </div>
              </div>
            )}

          </div>

        </div>

        {/* RIGHT SIDE - ACTIVE ORDERS DASHBOARD */}
        <div className="relative mx-auto w-full max-w-2xl lg:ml-auto">

          <div className="absolute -inset-5 rotate-2 rounded-[2.4rem] bg-primary/5" />

          <div className="relative rounded-[2rem] border border-white/80 bg-white/90 p-5 shadow-[0_35px_100px_rgba(27,67,50,.18)] backdrop-blur sm:p-8">

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-extrabold text-primary">
                  Your active orders
                </p>
                <p className="mt-1 text-xs text-muted">
                  Everything, in one calm view.
                </p>
              </div>

              <span className="rounded-full bg-alt-mint px-3 py-1.5 text-[11px] font-extrabold text-primary">
                2 in progress
              </span>
            </div>

            <div className="mt-6 rounded-2xl bg-alt-mint p-4 sm:p-5">

              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-extrabold text-primary">
                  BRX-0892 · LTD registration
                </span>

                <span className="text-[10px] font-bold text-secondary">
                  On track
                </span>
              </div>

              <ProgressTracker stage="submitted" />

            </div>

            <div className="mt-4 grid gap-2.5 hidden sm:grid">
              {[
                ["Business Name (BN)", "CAC · 3 hours", "₦35,000", "bg-alt-mint", BadgeCheck],
                ["Trademark registration", "IP · Filing support", "₦75,000", "bg-alt-cream", Sparkles],
                ["Tax clearance certificate", "Tax · FIRS", "₦100,000", "bg-amber-50", Landmark]
              ].map(([name, meta, price, color, Icon]) => (
                <div key={String(name)} className="flex items-center gap-3 rounded-2xl border border-line/70 bg-[#fbfcfb] p-3 sm:p-4">
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${color}`}><Icon className="size-4 text-primary" /></span>
                  <div className="min-w-0 flex-1"><p className="truncate text-xs font-extrabold text-ink sm:text-sm">{String(name)}</p><p className="text-[11px] text-muted">{String(meta)}</p></div>
                  <p className="text-xs font-black text-primary sm:text-sm">{String(price)}</p>
                </div>
              ))}
            </div>

          </div>

          {/* Floating labels */}
          <div className="float-card absolute -right-2 -top-6 rounded-2xl bg-secondary px-4 py-3 text-xs font-extrabold text-white shadow-xl sm:-right-5">
            Free bank account<br />
            with CAC registration
          </div>

          <div className="absolute -bottom-5 left-4 flex items-center gap-2 rounded-2xl border border-line bg-white px-4 py-3 text-xs font-bold text-primary shadow-xl sm:-left-7">

            <span className="grid size-6 place-items-center rounded-full bg-emerald-600 text-white">
              ✓
            </span>

            BN registration complete

          </div>

        </div>

      </div>

    </section>
  );
}
