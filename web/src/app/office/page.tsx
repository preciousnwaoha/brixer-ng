import { MapPin, Phone } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { PageBreadcrumb } from "@/components/content/page-breadcrumb";
import { PageSchema } from "@/components/content/page-schema";
import { FaqList } from "@/components/content/faq-list";
import { SupportCta } from "@/components/content/support-cta";
import { GrowthEnquiryLink } from "@/components/home/growth-enquiry-link";
import { CopyAddressButton } from "@/components/office/copy-address-button";
import { OfficeMedia } from "@/components/office/office-media";
import { officeFaqs } from "@/config/faqs";
import { siteConfig } from "@/config/site";
import { publicPageMetadata } from "@/lib/public-pages";

const title = "Our Office in Gwarinpa, Abuja";
const description = "Find The Brand Fixer and Brixer at Office C3, MIB Plaza, Gwarinpa, Abuja. See our address, meet the business and contact our team.";
export const metadata = publicPageMetadata(title, description, "/office");

export default function OfficePage() {
  return <PublicShell>
    <PageSchema title={title} description={description} path="/office" />
    <section className="bg-alt-mint pb-14 pt-6 sm:pb-20"><div className="shell">
      <PageBreadcrumb current="Our office" />
      <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
        <div><h1 className="display-title max-w-3xl text-balance text-5xl font-bold leading-[1.06] text-primary sm:text-6xl lg:text-7xl">Visit the people behind Brixer.</h1><p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">You’ll find The Brand Fixer in Gwarinpa, Abuja. Here’s our address and a closer look at the people helping you take care of business.</p><GrowthEnquiryLink className="mt-8" message="Hi Brixer, I’d like help finding your Gwarinpa office.">Ask about our office</GrowthEnquiryLink></div>
        <div className="rounded-[2rem] border border-primary/10 bg-white p-7 sm:p-9"><MapPin aria-hidden="true" className="size-7 text-secondary" /><h2 className="display-title mt-6 text-3xl font-bold text-primary">Find us in Abuja.</h2><address className="mt-5 text-lg not-italic leading-8 text-primary">{siteConfig.officeLocation}</address><p className="mt-3 text-sm text-muted">Gwarinpa, Abuja, Nigeria</p><div className="mt-6 border-t border-line pt-6"><CopyAddressButton address={siteConfig.officeLocation} /><a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-secondary hover:underline"><Phone aria-hidden="true" className="size-4" />{siteConfig.phone}</a></div></div>
      </div>
    </div></section>
    <OfficeMedia />
    <section className="bg-alt-mint py-16 sm:py-20"><div className="shell grid gap-9 lg:grid-cols-[.8fr_1.2fr] lg:gap-16"><div><h2 className="display-title text-4xl font-bold text-primary sm:text-5xl">A few useful answers.</h2><p className="mt-5 max-w-md text-base leading-7 text-muted">You can work with us online, wherever you are in Nigeria.</p></div><FaqList items={officeFaqs} prefix="office" /></div></section>
    <SupportCta title="Need help finding us?" copy="Call or message us and the team will help you locate the office." message="Hi Brixer, can you help me find Office C3 at MIB Plaza in Gwarinpa?" />
  </PublicShell>;
}
