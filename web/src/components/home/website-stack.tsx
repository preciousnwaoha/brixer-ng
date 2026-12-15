"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import type { WebsiteProject } from "@/config/growth";

export function WebsiteStack({ projects }: { projects: readonly WebsiteProject[] }) {
  const figureRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      setReducedMotion(preference.matches);
      if (preference.matches) setActiveIndex(0);
    };
    const updateVisibility = () => setPageVisible(!document.hidden);

    updateMotion();
    updateVisibility();
    preference.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);

    return () => {
      preference.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    const figure = figureRef.current;
    if (!figure) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(figure);
    return () => observer.disconnect();
  }, [projects.length]);

  useEffect(() => {
    if (projects.length < 2 || hovered || focused || !inView || !pageVisible || reducedMotion) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % projects.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, [projects.length, hovered, focused, inView, pageVisible, reducedMotion]);

  if (projects.length === 0) return null;

  const active = activeIndex % projects.length;
  const project = projects[active];

  return (
    <figure
      ref={figureRef}
      aria-label="Websites we’ve worked on"
      className="mx-auto w-full max-w-md pl-8 pt-4 sm:pl-12 sm:pt-5 lg:mx-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="relative isolate aspect-[16/10]">
        {projects.map((item, index) => {
          const depth = (index - active + projects.length) % projects.length;
          // Compress larger stacks into the same footprint instead of overflowing.
          const offset = depth === 0 ? 0 : 22 + (depth / Math.max(projects.length - 1, 1)) * 22;
          const style = {
            "--stack-x": `${-offset}px`,
            "--stack-y": `${depth === 0 ? 0 : -4 - depth / projects.length * 9}px`,
            "--stack-rotation": `${depth === 0 ? 0 : -2 - depth / projects.length * 4}deg`,
            "--stack-scale": depth === 0 ? 1 : 0.98 - depth / projects.length * 0.035,
            "--stack-opacity": depth === 0 ? 1 : 0.72,
            "--stack-z": projects.length - depth,
          } as CSSProperties;

          return (
            <div
              key={item.src}
              aria-hidden={depth !== 0}
              style={style}
              className="absolute inset-0 z-[var(--stack-z)] translate-x-[var(--stack-x)] translate-y-[var(--stack-y)] rotate-[var(--stack-rotation)] scale-[var(--stack-scale)] overflow-hidden rounded-xl border-4 border-alt-mint bg-alt-mint opacity-[var(--stack-opacity)] shadow-[0_16px_36px_rgba(0,0,0,.24)] transition-[translate,rotate,scale,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none"
            >
              <Image
                src={item.src}
                alt={depth === 0 ? item.alt : ""}
                fill
                sizes="(min-width: 640px) 400px, calc(100vw - 4rem)"
                className="object-cover object-top"
              />
            </div>
          );
        })}
      </div>
      <figcaption className="mt-4 min-h-11">
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-alt-mint/80 underline-offset-4 decoration-alt-sage transition-colors hover:text-alt-mint hover:underline focus-visible:text-alt-mint focus-visible:underline focus-visible:outline-2"
        >
          {project.name}
          <ArrowUpRight aria-hidden="true" className="size-3.5 text-alt-sage transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}
