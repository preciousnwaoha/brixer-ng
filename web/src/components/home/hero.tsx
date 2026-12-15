import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RegisterBusinessButton } from "@/components/cart/register-business-button";
import { HeroVideoStack } from "./hero-video-stack";
import { videos } from "@/config/site";
import { cn } from "@/lib/utils";

const notables = [
  {
    label: "Fast process",
    icon: "fast-process",
  },
  // {
  //   label: "500+ Clients",
  //   icon: "trusted-by-thousands",
  // },
  {
    label: "24/7 Support",
    icon: "support",
  },
  {
    label: "Best Price",
    icon: "best-price",
  },
  {
    label: "nationwide Delivery",
    icons: "nationwide-delivery",
  }
]

export function Hero() {
  const heroVideos = videos.slice(0, 3);

  return (
    <section className="noise relative overflow-hidden bg-[radial-gradient(circle_at_88%_8%,rgba(82,183,136,.17),transparent_30%),linear-gradient(135deg,#f4faf7_0%,#fff_55%,#f8efea_100%)] py-6 pb-0 md:py-8 md:pb-0 sm:py-12 sm:pb-0 lg:py-10 lg:pb-0">
      <div className={cn("shell grid items-center gap-8 md:gap-10 lg:gap-10 border-", heroVideos.length > 0 && "md:grid-cols-2")}>
        <div className="relative z-10 min-w-0 border-">
          <div className="hero-text-enter min-w-0 px-1 text-balance text-primary md:px-0 lg:px-0">
            <h1 className="display-title text-6xl font-black leading-[.88] sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl">
              <span className="hero-word-window">
                <span className="hero-word-track">
                  <span className="text-secondary">Register</span>
                  <span className="text-secondary">Protect</span>
                  <span className="text-secondary">Grow</span>
                </span>
              </span>
              <span className="block">
                <span className="block pt-2 ">Your</span>
                <span className="block pt-4 md:pl-18- lg:pl-12-">Businesses.</span>
              </span>
            </h1>
            <div className="mb-4 mt-7 ">
              <p className="max-w-xl  text-base leading-7 text-muted sm:text-lg sm:leading-8">
                We handle CAC registration, trademark, tax compliance, and corporate banking, so you don't have a headache.
              </p>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-2 sm:gap-3">
              <Button href="/#services" className="shrink-0 whitespace-nowrap px-4 sm:px-7">
                Browse services <ArrowRight className="size-4" />
              </Button>
              <RegisterBusinessButton variant="outline" className="px-4 sm:px-7" />
            </div>
          </div>
        </div>
        {heroVideos.length > 0 && <HeroVideoStack videos={heroVideos} />}
      </div>

      <div className="shell mt-10 flex flex-wrap items-center justify-center gap-6 md:mt-12 lg:mt-16">
        {notables.map((notable, index) => (
          <p key={index} className="text-sm text-muted text-center mt-2 rounded-t-3xl- border-2 border-b-0 border-[#121816]- border-primary py-3 px-4 ">
            <span className="font-light uppercase text-sm text-[#121816]">{notable.label}</span>
          </p>
        ))}
      </div>
    </section>
  );
}
