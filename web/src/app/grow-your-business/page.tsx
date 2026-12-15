import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Check } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { GrowthEnquiryLink } from "@/components/home/growth-enquiry-link";
import { WebsiteStack } from "@/components/home/website-stack";
import { growthServices, websiteProjects } from "@/config/growth";
import { growthFaqs } from "@/config/growth-faqs";
import { FaqList } from "@/components/content/faq-list";

const title = "Websites, Meta Ads & SEO for Nigerian Businesses";
const description = "Get a website, run Meta ads and improve your visibility in search and AI-assisted answers. The Brand Fixer helps you reach customers and turn visits into enquiries.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/grow-your-business" },
  openGraph: {
    title,
    description,
    url: "/grow-your-business",
    type: "website",
    locale: "en_NG",
    siteName: "Brixer",
  },
  twitter: { card: "summary_large_image", title, description },
};

const steps = [
  { title: "Talk through your goals", copy: "Tell us what you sell, who you want to reach and what you already have in place. We’ll help identify where to start." },
  { title: "Agree the work", copy: "We recommend the services that fit your goals, then agree the scope, cost and next steps with you before work begins." },
  { title: "Launch and improve", copy: "We build or set up the agreed work, check that it is ready to go, and review what is working as your business grows." },
];

export default function GrowYourBusinessPage() {
  return (
    <PublicShell>
      <section className="overflow-hidden bg-[#121816] py-16 text-alt-mint sm:py-20 lg:py-24">
        <div className="shell grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
          <div>
            <h1 className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.06] tracking-[-.055em] sm:text-6xl lg:text-7xl">
              Websites, ads and search. Handled for your business.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-alt-mint/75 sm:text-lg">
              Help more customers find you, understand what you offer and get in touch. The Brand Fixer handles your website, Meta ads and online visibility, so you can focus on running your business.
            </p>
            <GrowthEnquiryLink className="mt-8" />
          </div>
          {websiteProjects.length > 0 && <WebsiteStack projects={websiteProjects} />}
        </div>
        <nav aria-label="Explore business growth services" className="shell mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-sm font-semibold sm:mt-16">
          {growthServices.map((service) => (
            <Link key={service.id} href={`#${service.id}`} className="inline-flex min-h-11 items-center gap-2 underline-offset-4 transition-colors hover:text-alt-sage hover:underline focus-visible:underline">
              {service.name}<ArrowDownRight aria-hidden="true" className="size-4 text-alt-sage" />
            </Link>
          ))}
        </nav>
      </section>

      <section aria-label="How we can help your business grow" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="shell grid gap-14 sm:gap-20">
          {growthServices.map((service) => (
            <article key={service.id} id={service.id} className="grid gap-8 border-b border-line pb-14 last:border-b-0 last:pb-0 sm:pb-20 lg:grid-cols-2 lg:gap-20">
              <div>
                <h2 className="text-3xl font-extrabold tracking-[-.04em] text-primary sm:text-4xl">{service.name}</h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-muted">{service.description}</p>
              </div>
              <div>
                <ul className="grid gap-5">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-3 text-sm leading-7 text-ink sm:text-base">
                      <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary-2" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <GrowthEnquiryLink message={service.enquiryMessage} className="mt-7">
                  {service.cta}
                </GrowthEnquiryLink>
                <FaqList items={growthFaqs[service.id]} prefix={`growth-${service.id}`} className="mt-8" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-alt-mint py-16 sm:py-20">
        <div className="shell">
          <h2 className="max-w-2xl text-balance text-3xl font-extrabold leading-tight tracking-[-.04em] text-primary sm:text-4xl">
            Start with a conversation. Leave the work to us.
          </h2>
          <ol className="mt-10 grid gap-8 lg:grid-cols-3 lg:gap-12">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t border-primary/20 pt-5">
                <span aria-hidden="true" className="text-sm font-bold text-primary-2">0{index + 1}</span>
                <h3 className="mt-4 text-lg font-bold text-primary">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#121816] py-16 text-alt-mint sm:py-20">
        <div className="shell flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="max-w-2xl text-balance text-3xl font-extrabold leading-tight tracking-[-.04em] sm:text-5xl">Let’s talk about your next customer.</h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-alt-mint/75">Whether you need one service or a plan that brings them together, tell us what you have in mind.</p>
          </div>
          <GrowthEnquiryLink className="self-start lg:shrink-0" />
        </div>
        <div className="shell mt-10 border-t border-white/15 pt-6">
          <Link href="/#services" className="inline-flex min-h-11 items-center gap-2 text-sm text-alt-mint/75 underline-offset-4 hover:text-alt-mint hover:underline">
            Need business registration or compliance support?<ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
