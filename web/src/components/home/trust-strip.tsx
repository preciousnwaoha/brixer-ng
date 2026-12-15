import Image from "next/image";
import { Star } from "lucide-react";
import { trustStripConfig } from "@/config/trust";

export function TrustStrip() {
  const { heading, description, founder, documents, google } = trustStripConfig;

  return (
    <section
      id="trust"
      aria-labelledby="trust-heading"
      className="overflow-hidden bg-[#121816] text-alt-mint"
    >
      <div className="shell">
        <div className="pt-8 text-center sm:pt-10">
          <h2
            id="trust-heading"
            className="display-title text-2xl font-bold sm:text-3xl"
          >
            {heading}
          </h2>
          <p className="mt-2 text-sm leading-6 text-alt-mint/60 sm:text-base">
            {description}
          </p>
        </div>

        <div className="relative flex min-h-56 items-center md:min-h-64 lg:min-h-72">
          <div className="absolute bottom-0 left-0 h-56 w-40 overflow-hidden md:h-64 md:w-48 lg:h-72 lg:w-56">
            <Image
              src={founder.src}
              alt={founder.alt}
              fill
              sizes="(min-width: 1024px) 224px, (min-width: 768px) 192px, 160px"
              className="object-cover object-top [filter:drop-shadow(1px_0_0_#f0f7f4)_drop-shadow(-1px_0_0_#f0f7f4)_drop-shadow(0_1px_0_#f0f7f4)_drop-shadow(0_-1px_0_#f0f7f4)]"
            />
          </div>

          <dl className="relative ml-44 grid min-w-0 flex-1 grid-cols-2 items-start gap-2 sm:ml-48 sm:gap-10 md:ml-56 lg:ml-64 lg:gap-20">
            <div className="@container flex min-w-0 flex-col items-start gap-2 sm:items-center sm:text-center">
              <dt className="order-2 w-full max-w-[16ch] whitespace-normal text-xs leading-5 text-alt-mint/70 [overflow-wrap:anywhere] sm:text-sm">
                {documents.label}
              </dt>
              <dd className="display-title order-1 max-w-full whitespace-nowrap text-[length:clamp(1.5rem,44cqw,3rem)] font-bold leading-none sm:text-6xl lg:text-7xl">
                {documents.value}
              </dd>
            </div>

            <div className="@container flex min-w-0 flex-col items-start gap-2 sm:items-center sm:text-center">
              <dt className="order-2 w-full max-w-[16ch] whitespace-normal text-xs leading-5 text-alt-mint/70 [overflow-wrap:anywhere] sm:text-sm">
                {google.label}
              </dt>
              <dd className="order-1 flex max-w-full min-w-0 flex-col items-start gap-2 sm:items-center">
                <div className="flex max-w-full min-w-0 items-center gap-[clamp(.125rem,4cqw,.75rem)] sm:gap-3">
                  <Image
                    src={google.logo}
                    alt=""
                    width={32}
                    height={33}
                    className="size-[clamp(1rem,36cqw,2.5rem)] shrink-0 object-contain sm:size-12"
                  />
                  <span className="display-title whitespace-nowrap text-[length:clamp(1.5rem,44cqw,3rem)] font-bold leading-none sm:text-6xl lg:text-7xl">
                    {google.rating}
                  </span>
                  <span className="sr-only">out of {google.stars} stars</span>
                </div>
                <div aria-hidden="true" className="flex max-w-full gap-[clamp(1px,2cqw,4px)] text-amber-400 sm:gap-1">
                  {Array.from({ length: google.stars }, (_, index) => (
                    <Star
                      key={index}
                      className="size-[clamp(.5rem,16cqw,.875rem)] shrink-0 sm:size-4"
                      fill="currentColor"
                      strokeWidth={0}
                    />
                  ))}
                </div>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
