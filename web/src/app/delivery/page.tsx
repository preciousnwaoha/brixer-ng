import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { Button } from "@/components/ui/button";
import { PageBreadcrumb } from "@/components/content/page-breadcrumb";
import { PageSchema } from "@/components/content/page-schema";
import { FaqList } from "@/components/content/faq-list";
import { TrustVideo } from "@/components/content/trust-video";
import { SupportCta } from "@/components/content/support-cta";
import { DeliveryOptions } from "@/components/delivery/delivery-options";
import { DeliverySteps } from "@/components/delivery/delivery-steps";
import { deliveryFaqs } from "@/config/faqs";
import { publicBusiness, trustPageVideos } from "@/config/trust-pages";
import { publicPageMetadata } from "@/lib/public-pages";

const title = "Document Delivery Across Nigeria";
const description = "Receive your completed business documents digitally or arrange physical delivery across Nigeria. Find out how Brixer handles document access and delivery.";
export const metadata = publicPageMetadata(title, description, "/delivery");

export default function DeliveryPage() {
  return <PublicShell>
    <PageSchema title={title} description={description} path="/delivery" />
    <section className="overflow-hidden bg-alt-mint pt-6"><div className="shell">
      <PageBreadcrumb current="Document delivery" />
      <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_.75fr] lg:gap-12">
        <div className="pb-4 lg:pb-20"><h1 className="display-title max-w-3xl text-balance text-5xl font-bold leading-[1.06] text-primary sm:text-6xl lg:text-7xl">Your documents, delivered across Nigeria.</h1><p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">Get your completed files online, and arrange physical copies when you need them. We’ll help you understand what comes with your service and how to receive it.</p><div className="mt-8 flex flex-wrap gap-3"><Button href="/services" className="min-h-14 px-7 hover:-translate-y-0.5 active:scale-[.98] motion-reduce:transform-none">Explore services<ArrowRight aria-hidden="true" className="size-4" /></Button><Button href="/dashboard/orders" variant="outline" className="min-h-14 px-7">View my orders</Button></div></div>
        <div className="relative mx-auto h-80 w-full max-w-sm overflow-hidden rounded-t-[10rem] bg-alt-cream sm:h-96 lg:h-[29rem]"><Image src={publicBusiness.deliveryPortrait} alt="Princess Kingsley of The Brand Fixer pointing towards the document information below" fill priority sizes="(min-width: 640px) 384px, 90vw" className="object-contain object-bottom" /></div>
      </div>
    </div></section>
    <DeliveryOptions />
    <DeliverySteps />
    <section className="py-16 sm:py-24"><div className="shell grid items-start gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
      <div className="rounded-[2rem] bg-alt-mint p-7 text-muted sm:p-9"><TrustVideo video={trustPageVideos.delivery} /></div>
      <div><h2 className="display-title text-4xl font-bold text-primary sm:text-5xl">Before we send it.</h2><p className="mt-5 text-base leading-7 text-muted">A few answers about copies, charges and your completed files.</p><FaqList items={deliveryFaqs} prefix="delivery" className="mt-8" /></div>
    </div></section>
    <SupportCta title="Let’s get your documents to you." copy="Send your order reference and location, and we’ll help with your delivery enquiry." message="Hi Brixer, I’d like help with physical document delivery. My order reference and location are:" />
  </PublicShell>;
}
