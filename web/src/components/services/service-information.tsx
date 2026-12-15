import type { ServiceDefinition } from "@/types";
import { FaqList } from "@/components/content/faq-list";
import { serviceFaqs } from "@/lib/service-faqs";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ServiceRequirements({ service }: { service: ServiceDefinition }) {
  if (!service.formFields.length) return null;
  return <div className="mt-8 border-t border-primary/15 pt-6"><h2 className="text-lg font-bold text-primary">What you’ll need</h2><p className="mt-2 text-sm leading-6 text-muted">A preview of the starting requirements. You’ll submit these through your order after payment.</p><ul className="mt-4 grid gap-x-5 gap-y-2 sm:grid-cols-2">{service.formFields.map((field) => <li key={field.id} className="flex gap-2 text-sm leading-6 text-primary"><span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-secondary" /><span>{field.label}{!field.required && <span className="text-muted"> (optional)</span>}{field.help && <span className="block text-xs leading-5 text-muted">{field.help}</span>}</span></li>)}</ul></div>;
}

export function ServiceFaqSection({ service }: { service: ServiceDefinition }) {
  return <section className="bg-alt-mint py-16 sm:py-20"><div className="shell grid gap-9 lg:grid-cols-[.8fr_1.2fr] lg:gap-16"><div><h2 className="display-title max-w-xl text-balance text-4xl font-bold text-primary sm:text-5xl">Before you get started.</h2><p className="mt-5 max-w-md text-base leading-7 text-muted">A few useful answers about {service.shortName}.</p><Link href="/help" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-secondary hover:underline">More answers in our Help Centre<ArrowUpRight aria-hidden="true" className="size-4" /></Link></div><FaqList items={serviceFaqs(service)} prefix={`service-${service.slug}`} /></div></section>;
}
