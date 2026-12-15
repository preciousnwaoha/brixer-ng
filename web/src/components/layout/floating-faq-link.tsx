"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type MouseEvent, useEffect, useState } from "react";
import { sectionPortraits } from "@/config/section-portraits";
import { cn } from "@/lib/utils";

export function FloatingFaqLink() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 32);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, [pathname]);

  function scrollToFaq(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const faq = document.getElementById("faq");
    if (!faq) return;

    event.preventDefault();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    faq.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "start" });
    faq.focus({ preventScroll: true });
    if (window.location.hash !== "#faq") window.history.pushState(null, "", "#faq");
  }

  return (
    <Link
      href="/#faq"
      prefetch={false}
      onClick={scrollToFaq}
      aria-label="Questions? Go to frequently asked questions"
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
      className={cn(
        "group fixed bottom-[calc(16rem+env(safe-area-inset-bottom))] right-2 z-40 flex w-20 flex-col items-center gap-1 rounded-xl p-1 no-underline transition-[opacity,translate,visibility] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none sm:bottom-[calc(16rem+env(safe-area-inset-bottom))] sm:right-4 sm:w-24",
        visible ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-2 opacity-0",
      )}
    >
      <span className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-bold leading-4 text-white shadow-sm transition-colors group-hover:bg-secondary-2">
        Click here
      </span>
      <Image
        {...sectionPortraits.faqPrompt}
        alt=""
        draggable={false}
        sizes="(min-width: 640px) 64px, 56px"
        className={cn(
          "h-auto w-14 origin-bottom select-none object-contain drop-shadow-[0_3px_5px_rgba(18,24,22,.16)] group-hover:[animation-play-state:paused] group-focus-visible:[animation-play-state:paused] motion-safe:animate-[faq-nudge_8s_ease-in-out_infinite] sm:w-16",
          !visible && "[animation-play-state:paused]",
        )}
      />
      <span className="rounded-full border border-primary/15 bg-alt-mint px-2.5 py-1 text-xs font-bold leading-4 text-primary shadow-sm motion-safe:animate-pulse">
        Questions?
      </span>
    </Link>
  );
}
