import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { homeFaqs } from "@/config/faqs";
import { FaqList } from "@/components/content/faq-list";
import { SectionHeading } from "@/components/ui/section-heading";

export function FaqSection() {
  return (
    <section id="faq" aria-label="Frequently asked questions" tabIndex={-1} className="bg-[#fbfcfb] py-16 sm:py-16">
      <div className="shell grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div><SectionHeading
          title="Frequently asked questions"
          copy="The essentials before you start. Find more answers in our Help Centre, or reach out to our team."
        /><Link href="/help" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-secondary underline-offset-4 hover:underline">Visit the Help Centre<ArrowUpRight aria-hidden="true" className="size-4" /></Link></div>
        <FaqList items={homeFaqs} prefix="home" />
      </div>
    </section>
  );
}
