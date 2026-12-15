import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GrowthEnquiryLink } from "@/components/home/growth-enquiry-link";

export function SupportCta({ title = "A real person, when you need one.", copy = "Have a question about a service or an existing order? We’re here to help.", message = "Hi Brixer, I have a question. Can you help?" }: { title?: string; copy?: string; message?: string }) {
  return <section className="bg-[#121816] py-14 text-alt-mint sm:py-20">
    <div className="shell grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
      <div><h2 className="display-title max-w-2xl text-balance text-3xl font-bold leading-tight sm:text-5xl">{title}</h2><p className="mt-5 max-w-2xl text-base leading-7 text-alt-mint/70">{copy}</p></div>
      <div className="flex flex-col items-start gap-3"><GrowthEnquiryLink message={message}>Message us on WhatsApp</GrowthEnquiryLink><Link href="/contact" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline">All contact options<ArrowUpRight aria-hidden="true" className="size-4" /></Link></div>
    </div>
  </section>;
}
