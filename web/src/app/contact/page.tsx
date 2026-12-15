import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { PageBreadcrumb } from "@/components/content/page-breadcrumb";
import { PageSchema } from "@/components/content/page-schema";
import { ContactChannels } from "@/components/contact/contact-channels";
import { ContactRoutes } from "@/components/contact/contact-routes";
import { GrowthEnquiryLink } from "@/components/home/growth-enquiry-link";
import { publicBusiness } from "@/config/trust-pages";
import { siteConfig } from "@/config/site";
import { publicPageMetadata } from "@/lib/public-pages";

const title = "Contact Brixer & The Brand Fixer";
const description = "Contact The Brand Fixer by WhatsApp, phone or email. Get help choosing a Brixer service, checking an order, asking about payment or finding our Abuja office.";
export const metadata = publicPageMetadata(title, description, "/contact");

export default function ContactPage() {
  return <PublicShell>
    <PageSchema title={title} description={description} path="/contact" />
    <section className="overflow-hidden bg-alt-mint pt-6"><div className="shell">
      <PageBreadcrumb current="Contact" />
      <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
        <div className="pb-4 lg:pb-16"><h1 className="display-title text-balance text-5xl font-bold leading-[1.06] text-primary sm:text-7xl">How can we help?</h1><p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">A question before you start, or help with your next step? Reach The Brand Fixer directly by WhatsApp, email or phone.</p><div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"><GrowthEnquiryLink message="Hi Brixer, I’d like some help with my business.">Chat on WhatsApp</GrowthEnquiryLink><Link href="/help" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-secondary hover:underline">Browse helpful answers<ArrowUpRight aria-hidden="true" className="size-4" /></Link></div></div>
        <div className="relative mx-auto h-60 w-full max-w-sm overflow-hidden rounded-t-[10rem] bg-alt-cream sm:h-72 lg:h-80"><Image src={publicBusiness.welcomePortrait} alt="Princess Kingsley waving, welcoming you to contact The Brand Fixer" fill priority sizes="(min-width: 640px) 384px, 90vw" className="object-contain object-bottom" /></div>
      </div>
    </div></section>
    <ContactChannels />
    <ContactRoutes />
    <section className="py-16 sm:py-20"><div className="shell grid items-start gap-8 lg:grid-cols-2 lg:gap-20"><div><MapPin aria-hidden="true" className="mb-5 size-6 text-secondary" /><h2 className="display-title text-4xl font-bold text-primary sm:text-5xl">Find us in Abuja.</h2><address className="mt-5 max-w-md text-base not-italic leading-8 text-muted">{siteConfig.officeLocation}</address><Link href="/office" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-secondary hover:underline">See our office page<ArrowUpRight aria-hidden="true" className="size-4" /></Link></div><div className="rounded-[2rem] bg-alt-cream p-7 sm:p-9"><h2 className="display-title text-3xl font-bold text-primary">Already placed an order?</h2><p className="mt-4 text-sm leading-7 text-muted">Your dashboard keeps your order information, progress and documents together. If you contact us, include your order reference so we can help with the right service.</p><Link href="/dashboard/orders" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-secondary px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-secondary-2 active:scale-[.98] motion-reduce:transform-none">View my orders<ArrowUpRight aria-hidden="true" className="size-4" /></Link></div></div></section>
  </PublicShell>;
}
