"use client";

import Link from "next/link";
import { Menu, X, ShoppingCart } from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const pathname = usePathname();
  const cart = useCart();
  const count = cart.items.reduce((n, item) => n + item.quantity, 0);

  useEffect(() => {
    const updateActiveLink = () => {
      const currentHash = window.location.hash;

      // First, check whether the current URL matches an anchor link.
      const matchingAnchor = siteConfig.nav.find((item) => {
        const [targetPath, targetHash] = item.href.split("#");

        return (
          targetHash &&
          pathname === (targetPath || "/") &&
          currentHash === `#${targetHash}`
        );
      });

      if (matchingAnchor) {
        setActiveHref(matchingAnchor.href);
        return;
      }

      // Otherwise, check for a normal page link.
      const matchingPage = siteConfig.nav.find((item) => {
        if (item.href.includes("#")) return false;

        return (
          pathname === item.href ||
          pathname.startsWith(`${item.href}/`)
        );
      });

      setActiveHref(matchingPage?.href ?? "");
    };

    updateActiveLink();

    window.addEventListener("hashchange", updateActiveLink);
    window.addEventListener("popstate", updateActiveLink);

    return () => {
      window.removeEventListener("hashchange", updateActiveLink);
      window.removeEventListener("popstate", updateActiveLink);
    };
  }, [pathname]);

  const isActive = (href: string) => activeHref === href;

  const desktopLinkClass = (active: boolean) =>
    `relative py-2 text-sm font-semibold transition after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-alt-sage after:transition-transform hover:text-primary hover:after:scale-x-100 ${
      active
        ? "text-primary after:scale-x-100"
        : "text-ink/80"
    }`;

  const mobileLinkClass = (active: boolean) =>
    `rounded-xl px-4 py-3 text-base font-semibold transition hover:bg-alt-mint hover:text-primary ${
      active
        ? "bg-alt-mint text-primary underline decoration-alt-sage decoration-2 underline-offset-4"
        : "text-ink/80"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/90 backdrop-blur-xl">
      <div className="shell flex h-[76px] items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-4 lg:flex xl:gap-8" aria-label="Primary navigation">
          {siteConfig.nav.map((item) => {
            const active = isActive(item.href);

            return (
            <Link
              key={item.href}
              className={desktopLinkClass(active)}
              href={item.href}
              onClick={() => setActiveHref(item.href)}
              aria-current={
                active
                  ? item.href.includes("#")
                    ? "location"
                    : "page"
                  : undefined
              }
            >
              {item.label}
            </Link>
            );
          })}
        </nav>
        <div className="ml-auto mr-3 flex items-center gap-2 lg:ml-0 lg:mr-0">
          <Link href="/cart" aria-label={`Cart, ${count} items`} className="relative grid size-11 place-items-center rounded-xl border border-line"><ShoppingCart className="size-5" />{count > 0 && <span className="absolute -right-2 -top-2 rounded-full bg-secondary px-1.5 text-xs font-bold text-white">{count}</span>}</Link>
          <Button href="/dashboard" className="hidden px-3 sm:inline-flex">Dashboard</Button>
        </div>
        <button className="grid size-11 place-items-center rounded-xl border border-line lg:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-line bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav className="mx-auto grid max-w-xl gap-1" aria-label="Mobile navigation">
            <Link href="/dashboard" onClick={() => setOpen(false)} className="rounded-xl bg-secondary px-4 py-3 text-base font-semibold text-white sm:hidden">Dashboard</Link>
            {siteConfig.nav.map((item) => {
              const active = isActive(item.href);

              return (
              <Link
                key={item.href}
                onClick={() => {
                  setActiveHref(item.href);
                  setOpen(false);
                }}
                className={mobileLinkClass(active)}
                href={item.href}
                aria-current={
                  active
                    ? item.href.includes("#")
                      ? "location"
                      : "page"
                    : undefined
                }
              >
                {item.label}
              </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
