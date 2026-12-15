import { ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { Button } from "@/components/ui/button";
import { AboutHero } from "@/components/about/about-hero";
import { AboutStory } from "@/components/about/about-story";
import { AboutFounder } from "@/components/about/about-founder";
import { ClientWork } from "@/components/about/client-work";
import { PageSchema } from "@/components/content/page-schema";
import { publicPageMetadata } from "@/lib/public-pages";

const title = "About Brixer & The Brand Fixer";
const description = "Meet Princess Kingsley, founder of The Brand Fixer. Brixer brings business registration, compliance and digital growth services together in one place.";
export const metadata = publicPageMetadata(title, description, "/about");

export default function AboutPage() {
  return <PublicShell>
    <PageSchema title={title} description={description} path="/about" />
    <AboutHero />
    <AboutStory />
    <AboutFounder />
    <ClientWork />
    <section className="bg-alt-cream py-16 sm:py-20"><div className="shell text-center"><h2 className="display-title mx-auto max-w-3xl text-balance text-4xl font-bold leading-tight text-primary sm:text-6xl">Let’s help you take the next step.</h2><p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted">Find the service your business needs, with the people to help you get it done.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><Button href="/services" className="min-h-14 px-7 hover:-translate-y-0.5 active:scale-[.98] motion-reduce:transform-none">Find your service<ArrowRight aria-hidden="true" className="size-4" /></Button><Button href="/office" variant="outline" className="min-h-14 px-7">View our office</Button></div></div></section>
  </PublicShell>;
}
