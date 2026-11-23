
"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";

export function TrustStrip() {
  const companies = siteConfig.companies;
  const count = Number(companies.length);

  const trackRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);

  // Update the active logo only when it actually changes.
  const setActive = useCallback((index: number) => {
    if (activeRef.current !== index) {
      activeRef.current = index;
      setActiveIndex(index);
    }
  }, []);

  useEffect(() => {
    const track = trackRef.current;

    if (!track || count < 2) return;

    const items = Array.from(
      track.querySelectorAll<HTMLElement>(".trust-logo-item")
    );

    if (items.length !== count * 3) return;

    let frameId = 0;
    let lastTime = 0;

    let scrollPosition = 0;
    let loopDistance = 0;
    let viewportCenter = 0;

    let centers: number[] = [];

    let isManualScrolling = false;

    let resumeTimer: ReturnType<typeof setTimeout> | undefined;

    const resumeDelay = 1800;

    const mobileQuery = window.matchMedia("(max-width: 640px)");

    let speed = 36;

    // Measure the position of every logo.
    const measureLayout = () => {
      const trackRect = track.getBoundingClientRect();

      centers = items.map((item) => {
        const rect = item.getBoundingClientRect();

        return (
          rect.left -
          trackRect.left +
          track.scrollLeft +
          rect.width / 2
        );
      });

      // Distance between equivalent logos in consecutive copies.
      loopDistance = centers[count] - centers[0];

      // Centre of the visible scrolling area.
      viewportCenter = track.clientWidth / 2;

      // Adjust animation speed for smaller screens.
      speed = mobileQuery.matches ? 32 : 36;
    };

    // Find the logo physically closest to the viewport centre.
    const getClosestIndex = () => {
      const center = scrollPosition + viewportCenter;

      let closestIndex = 0;
      let smallestDistance = Infinity;

      centers.forEach((itemCenter, index) => {
        const distance = Math.abs(itemCenter - center);

        if (distance < smallestDistance) {
          smallestDistance = distance;
          closestIndex = index;
        }
      });

      return closestIndex;
    };

    // Keep the animation inside the middle copy.
    const normalizePosition = () => {
      const center = scrollPosition + viewportCenter;

      if (center >= centers[count * 2]) {
        scrollPosition -= loopDistance;
      } else if (center < centers[count]) {
        scrollPosition += loopDistance;
      }
    };

    // Initial measurement.
    measureLayout();

    if (!loopDistance || !Number.isFinite(loopDistance)) return;

    // Start in the middle copy.
    const visibleCount = mobileQuery.matches ? 3 : 5;
    const middleOffset = Math.floor(visibleCount / 2);

    const initialIndex = count + middleOffset;

    scrollPosition = centers[initialIndex] - viewportCenter;

    track.scrollLeft = scrollPosition;

    setActive(initialIndex);

    // Schedule automatic movement after user interaction.
    const scheduleResume = () => {
      if (resumeTimer) {
        clearTimeout(resumeTimer);
      }

      resumeTimer = setTimeout(() => {
        scrollPosition = track.scrollLeft;

        normalizePosition();

        track.scrollLeft = scrollPosition;

        setActive(getClosestIndex());

        isManualScrolling = false;

        // Reset time to avoid a sudden jump.
        lastTime = 0;
      }, resumeDelay);
    };

    // Pause automatic movement.
    const pauseAnimation = () => {
      isManualScrolling = true;

      if (resumeTimer) {
        clearTimeout(resumeTimer);
      }
    };

    // Main animation loop.
    const animate = (time: number) => {
      if (!lastTime) {
        lastTime = time;
      }

      const delta = Math.min((time - lastTime) / 1000, 1 / 30);

      lastTime = time;

      if (!isManualScrolling) {
        scrollPosition += speed * delta;

        normalizePosition();

        track.scrollLeft = scrollPosition;

        setActive(getClosestIndex());
      }

      frameId = requestAnimationFrame(animate);
    };

    const handleVisibilityChange = () => {
      lastTime = 0;
    };

    // Handle manual scrolling.
    const handleScroll = () => {
      if (!isManualScrolling) return;

      scrollPosition = track.scrollLeft;

      setActive(getClosestIndex());

      scheduleResume();
    };

    // Recalculate the layout when the screen changes.
    const handleResize = () => {
      const currentCompany = activeRef.current % count;

      measureLayout();

      if (!loopDistance) return;

      // Move the currently active company into the middle copy.
      const newIndex = count + currentCompany;

      scrollPosition = centers[newIndex] - viewportCenter;

      track.scrollLeft = scrollPosition;

      setActive(newIndex);

      lastTime = 0;
    };

    // Mouse, touch and pointer interactions.
    const handlePointerDown = () => {
      pauseAnimation();
    };

    const handlePointerUp = () => {
      if (isManualScrolling) {
        scheduleResume();
      }
    };

    const handleWheel = () => {
      pauseAnimation();
      scheduleResume();
    };

    // Register event listeners.
    track.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    track.addEventListener("wheel", handleWheel, {
      passive: true,
    });

    track.addEventListener("pointerdown", handlePointerDown);

    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    mobileQuery.addEventListener("change", handleResize);

    // Start animation.
    frameId = requestAnimationFrame(animate);

    // Cleanup.
    return () => {
      cancelAnimationFrame(frameId);

      if (resumeTimer) {
        clearTimeout(resumeTimer);
      }

      track.removeEventListener("scroll", handleScroll);
      track.removeEventListener("wheel", handleWheel);
      track.removeEventListener("pointerdown", handlePointerDown);

      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);

      mobileQuery.removeEventListener("change", handleResize);
    };
  }, [count, setActive]);

  if (count === 0) return null;

  // Three copies allow the animation to loop continuously.
  const displayedCompanies = [
    ...companies,
    ...companies,
    ...companies,
  ];

  return (
  <section
    className="bg-alt-mint py-8 sm:py-10"
    aria-label="Our partners"
  >
    {/* Heading */}
    <div className="shell">
      <div className="mb-4 text-center sm:mb-6">
        <h2 className="display-title text-2xl font-bold text-primary sm:text-3xl">
          Our Clients
        </h2>

        <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
          Companies that use our service. 
        </p>
      </div>
    </div>

    {/* Full-width logo track */}
    <div className="w-full border-y border-white/10 bg-[#e8f1ec] py-3 sm:py-3 rounded-lg">
      <div ref={trackRef} className="trust-logo-track">
        {displayedCompanies.map((company, index) => {
          const isActive = activeIndex === index;

          return (
            <div
              key={`${company.name}-${index}`}
              className={`trust-logo-item ${
                isActive ? "is-active" : ""
              }`}
            >
              <div className="trust-logo-image-wrap">
                <Image
                  src={company.logo}
                  alt={`${company.name} logo`}
                  width={120}
                  height={80}
                  className="trust-logo-image"
                />
              </div>

            </div>
          );
        })}
      </div>
    </div>
  </section>
);
}
