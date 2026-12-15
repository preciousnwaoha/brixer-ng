import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PublicShell } from "@/components/layout/public-shell";
import { PageBreadcrumb } from "@/components/content/page-breadcrumb";
import { PageSchema } from "@/components/content/page-schema";
import { FaqList } from "@/components/content/faq-list";
import { FaqDeepLinks } from "@/components/content/faq-deep-links";
import { SupportCta } from "@/components/content/support-cta";
import { helpFaqGroups } from "@/config/faqs";
import { publicPageMetadata } from "@/lib/public-pages";

const title = "Help Centre & Frequently Asked Questions";
const description = "Find answers about Brixer services, payments, orders, account access, documents and nationwide delivery. Get the right information and reach The Brand Fixer for help.";
export const metadata = publicPageMetadata(title, description, "/help");

export default function HelpPage() {
  return <PublicShell>
    <PageSchema title={title} description={description} path="/help" />
    <section className="bg-alt-mint pb-14 pt-6 sm:pb-20"><div className="shell"><PageBreadcrumb current="Help Centre" /><h1 className="display-title max-w-4xl text-balance text-5xl font-bold leading-[1.06] text-primary sm:text-6xl lg:text-7xl">Answers for your next step.</h1><p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">From choosing your first service to finding your completed documents. Browse a topic below, or get in touch if you need a hand.</p><div className="mt-7 flex flex-wrap gap-x-7 gap-y-2"><Link href="/services" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-secondary px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-secondary-2 active:scale-[.98] motion-reduce:transform-none">Explore services<ArrowUpRight aria-hidden="true" className="size-4" /></Link><Link href="/contact" className="inline-flex min-h-12 items-center gap-2 text-sm font-bold text-secondary hover:underline">Contact our team<ArrowUpRight aria-hidden="true" className="size-4" /></Link></div></div></section>
    <section id="faq" aria-label="Frequently asked questions" tabIndex={-1} className="py-14 sm:py-20"><div className="shell grid items-start gap-10 lg:grid-cols-[.65fr_1.35fr] lg:gap-16">
      <nav aria-label="Help topics" className="rounded-2xl bg-alt-mint p-5 lg:sticky lg:top-28 lg:p-7"><h2 className="text-lg font-bold text-primary">Browse by topic</h2><ul className="mt-4 grid gap-1">{helpFaqGroups.map((group) => <li key={group.id}><Link href={`#${group.id}`} className="flex min-h-12 items-center justify-between gap-4 rounded-lg px-2 py-3 text-sm font-semibold text-primary transition hover:bg-white">{group.title}<ArrowDownRight aria-hidden="true" className="size-4 shrink-0 text-secondary" /></Link></li>)}</ul><div className="mt-5 border-t border-primary/15 pt-5"><Link href="/dashboard/orders" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-secondary hover:underline">View my orders<ArrowUpRight aria-hidden="true" className="size-4" /></Link></div></nav>
      <div className="grid min-w-0 gap-12 sm:gap-16">{helpFaqGroups.map((group) => <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`}><h2 id={`${group.id}-title`} className="display-title text-3xl font-bold text-primary sm:text-4xl">{group.title}</h2><p className="mb-6 mt-3 text-sm leading-7 text-muted">{group.description}</p><FaqList items={group.items} prefix="help" permalinks /></section>)}</div>
    </div></section>
    <FaqDeepLinks />
    <SupportCta title="Still have a question?" copy="Our team can help you choose a service or find the next step for an existing order." />
  </PublicShell>;
}
