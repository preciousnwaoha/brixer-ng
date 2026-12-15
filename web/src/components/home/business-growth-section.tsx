import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { growthServices, websiteProjects } from "@/config/growth";
import { sectionPortraits } from "@/config/section-portraits";
import { GrowthEnquiryLink } from "./growth-enquiry-link";
import { WebsiteStack } from "./website-stack";

export function BusinessGrowthSection() {
  return (
    <section id="business-growth" aria-labelledby="business-growth-heading" className="relative isolate overflow-hidden bg-[#121816] pb-16 pt-40 text-alt-mint sm:py-20 lg:py-24">
      <Image
        {...sectionPortraits.businessGrowth}
        alt=""
        aria-hidden="true"
        draggable={false}
        sizes="(min-width: 1280px) 224px, (min-width: 1024px) 192px, (min-width: 640px) 160px, 128px"
        className="pointer-events-none absolute right-0 top-0 z-0 h-auto w-32 select-none object-contain sm:w-40 lg:w-48 xl:w-56"
      />
      <div className="shell relative z-10 grid items-start gap-y-9 sm:gap-y-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-x-16 lg:gap-y-12">
        <h2 id="business-growth-heading" className="display-title max-w-2xl text-balance text-[2.5rem] font-bold leading-[1.08] sm:text-5xl lg:col-start-2 lg:row-start-1 lg:pt-24 lg:text-[3.5rem] xl:text-[4rem]">
          {/* Let's bring you <br />
          more customers <br /> and online visibility */}
          Bring people <br />
          to your business <br />
          <span className="text-alt-sage">online</span>. Automate.
        </h2>
        {websiteProjects.length > 0 && (
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <WebsiteStack projects={websiteProjects} />
          </div>
        )}
        <p className="max-w-md text-balance text-2xl leading-[1.25] tracking-[-.035em] text-alt-mint/90 sm:text-3xl lg:col-start-1 lg:row-start-2 lg:self-end">
          We build your website and help the right people find it through search, AI, and Meta ads.
        </p>
        <div className="min-w-0 lg:col-start-2 lg:row-start-2 lg:self-end">
          <ul aria-label="More ways we can help your business" className="flex items-stretch text-center text-[11px] font-semibold uppercase leading-5 tracking-[.06em] text-alt-mint/85 sm:text-sm">
            {growthServices.slice(0, 3).map((service, index) => (
              <li key={service.id} className={`flex min-w-0 flex-1 items-center justify-center px-2 py-1 first:pl-0 last:pr-0 sm:px-5 ${index === 1 ? "border-x border-alt-sage/40" : ""}`}>
                {service.name}
              </li>
            ))}
          </ul>
          <ul aria-label="Automation and business listing services" className="mx-auto mt-3 flex max-w-md items-stretch justify-center text-center text-[11px] font-semibold uppercase leading-5 tracking-[.06em] text-alt-mint/85 sm:text-sm">
            {growthServices.slice(3).map((service) => (
              <li key={service.id} className="flex min-w-0 flex-1 items-center justify-center border-alt-sage/40 px-2 py-1 first:border-r first:pl-0 last:pr-0 sm:px-5">
                {service.name}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-2">
            <GrowthEnquiryLink className="flex-1 px-3 sm:px-5" />
            <Link
              href="/grow-your-business"
              aria-label="Learn more about websites, Meta ads and SEO"
              className="group relative inline-flex min-h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-secondary text-secondary transition duration-200 hover:-translate-y-0.5 hover:border-alt-mint hover:bg-alt-mint hover:text-secondary-2 active:translate-y-0 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transform-none"
            >
              <ArrowUpRight aria-hidden="true" className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" />
              <span className="pointer-events-none absolute -top-10 right-0 whitespace-nowrap rounded-md bg-alt-mint px-3 py-1.5 text-xs font-semibold text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">Learn more</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
