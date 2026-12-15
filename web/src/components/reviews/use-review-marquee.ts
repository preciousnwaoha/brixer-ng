"use client";

import { useEffect, useRef, useState } from "react";
import { reviewMarqueeConfig } from "@/config/reviews";
import { reviewMarqueeMetrics, tickerSpeed } from "@/lib/review-marquee";

export function useReviewMarquee() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLUListElement>(null);
  const [copies, setCopies] = useState(2);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const group = firstGroupRef.current;
    if (!viewport || !track || !group) return;

    const ticker = document.querySelector<HTMLElement>("[data-activity-ticker-track]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchDevice = window.matchMedia("(hover: none)");
    const pendingFrames = new Set<number>();
    let disposed = false;
    let distance = 0;
    let duration = 0;
    let keyboard = false;
    let keyboardPaused = false;
    let touchPaused = false;

    const nextFrame = (callback: () => void) => {
      const id = requestAnimationFrame(() => {
        pendingFrames.delete(id);
        callback();
      });
      pendingFrames.add(id);
    };
    const syncPause = () => { track.dataset.paused = String(keyboardPaused || touchPaused); };
    const videoCard = (target: EventTarget | null) => {
      const card = target instanceof Element ? target.closest<HTMLElement>("[data-video-review]") : null;
      return card && viewport.contains(card) ? card : null;
    };

    const measure = () => {
      if (disposed) return;
      const previous = track.getAnimations()[0];
      const offset = previous && typeof previous.currentTime === "number" && duration > 0
        ? (previous.currentTime % duration) / duration * distance : 0;

      if (reducedMotion.matches) {
        const wasAnimated = viewport.dataset.animated === "true";
        track.dataset.ready = "false";
        viewport.dataset.animated = "false";
        if (wasAnimated) viewport.scrollLeft = 0;
        setCopies(1);
        return;
      }

      const speed = ticker
        ? tickerSpeed(ticker.getBoundingClientRect().width, getComputedStyle(ticker).animationDuration, reviewMarqueeConfig.fallbackPixelsPerSecond)
        : reviewMarqueeConfig.fallbackPixelsPerSecond;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const metrics = reviewMarqueeMetrics(group.getBoundingClientRect().width, gap, viewport.clientWidth, speed);
      if (!metrics.distance) return;
      distance = metrics.distance;
      duration = metrics.duration;
      track.style.setProperty("--reviews-distance", `${distance}px`);
      track.style.setProperty("--reviews-duration", `${duration}ms`);
      if (viewport.dataset.animated !== "true") viewport.scrollLeft = 0;
      track.dataset.ready = "true";
      viewport.dataset.animated = "true";
      setCopies(metrics.copies);
      const animation = track.getAnimations()[0];
      if (animation) animation.currentTime = (offset % distance) / speed * 1000;
    };

    const revealKeyboardVideo = (card: HTMLElement) => {
      const animation = track.getAnimations()[0];
      if (!animation || !distance || !duration) return;
      const box = card.getBoundingClientRect();
      const viewportBox = viewport.getBoundingClientRect();
      const current = typeof animation.currentTime === "number" ? animation.currentTime : 0;
      const offset = (current % duration) / duration * distance;
      const target = offset + viewport.scrollLeft + box.left + box.width / 2 - viewportBox.left - viewport.clientWidth / 2;
      const nextOffset = Math.max(0, Math.min(Math.max(0, distance - viewport.clientWidth), target));
      viewport.scrollLeft = 0;
      animation.currentTime = nextOffset / distance * duration;
    };

    const checkFocus = () => {
      const card = videoCard(document.activeElement);
      keyboardPaused = !!card && keyboard;
      if (!card) touchPaused = false;
      else if (touchDevice.matches && !keyboard) touchPaused = true;
      syncPause();
      if (card && keyboardPaused) revealKeyboardVideo(card);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        keyboard = true;
        touchPaused = false;
        nextFrame(checkFocus);
      }
    };
    const handlePointerDown = (event: PointerEvent) => {
      keyboard = false;
      keyboardPaused = false;
      touchPaused = event.pointerType !== "mouse" && !!videoCard(event.target);
      syncPause();
    };
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      keyboard = false;
      if (!keyboardPaused && !touchPaused) return;
      keyboardPaused = false;
      touchPaused = false;
      syncPause();
    };
    // An embedded player's events do not bubble out of its document. Window focus
    // tells us when a cross-origin iframe receives touch or keyboard interaction.
    const scheduleFocusCheck = () => nextFrame(checkFocus);

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(group);
    if (ticker) observer.observe(ticker);
    void document.fonts.ready.then(measure);
    reducedMotion.addEventListener("change", measure);
    document.addEventListener("keydown", handleKeyDown, true);
    document.addEventListener("pointerdown", handlePointerDown, true);
    document.addEventListener("pointermove", handlePointerMove, true);
    document.addEventListener("focusin", scheduleFocusCheck);
    document.addEventListener("focusout", scheduleFocusCheck);
    window.addEventListener("blur", scheduleFocusCheck);
    window.addEventListener("focus", scheduleFocusCheck);

    return () => {
      disposed = true;
      observer.disconnect();
      pendingFrames.forEach(cancelAnimationFrame);
      reducedMotion.removeEventListener("change", measure);
      document.removeEventListener("keydown", handleKeyDown, true);
      document.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("pointermove", handlePointerMove, true);
      document.removeEventListener("focusin", scheduleFocusCheck);
      document.removeEventListener("focusout", scheduleFocusCheck);
      window.removeEventListener("blur", scheduleFocusCheck);
      window.removeEventListener("focus", scheduleFocusCheck);
    };
  }, []);

  return { viewportRef, trackRef, firstGroupRef, copies };
}
