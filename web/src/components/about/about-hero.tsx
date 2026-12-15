import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageBreadcrumb } from "@/components/content/page-breadcrumb";
import { publicBusiness } from "@/config/trust-pages";

export function AboutHero() {
  return <section className="bg-alt-mint pb-14 pt-6 sm:pb-20 lg:pb-24">
    <div className="shell">
      <PageBreadcrumb current="About Brixer" />
      <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
        <div>
          <h1 className="display-title max-w-3xl text-balance text-5xl font-bold leading-[1.06] text-primary sm:text-6xl lg:text-7xl">The people behind your next business step.</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">Brixer is the online home of <strong className="font-semibold text-primary">The Brand Fixer</strong>, founded by {publicBusiness.founder}. We help businesses with registration and compliance, and with the digital presence they need to grow.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3"><Button href="/services" className="min-h-14 px-7 hover:-translate-y-0.5 active:scale-[.98] motion-reduce:transform-none">Explore our services<ArrowRight aria-hidden="true" className="size-4" /></Button><Button href="#princess-kingsley" variant="outline" className="min-h-14 px-6">Meet Princess<ArrowUpRight aria-hidden="true" className="size-4" /></Button></div>
        </div>
        <figure className="mx-auto w-full max-w-md lg:justify-self-end">
          <div className="overflow-hidden rounded-[2rem] bg-alt-cream"><Image src={publicBusiness.portrait} alt="Princess Kingsley, founder of The Brand Fixer and Brixer, in a white suit" width={902} height={876} priority sizes="(min-width: 1024px) 400px, (min-width: 640px) 448px, 90vw" className="h-auto w-full" /></div>
          <figcaption className="mt-5 border-l-2 border-secondary pl-4"><p className="font-bold text-primary">{publicBusiness.founder}</p><p className="mt-1 text-sm text-muted">{publicBusiness.founderRole}</p></figcaption>
        </figure>
      </div>
    </div>
  </section>;
}
