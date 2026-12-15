import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { emailLink, whatsappLink } from "@/lib/contact-links";

const routes = [
  { title: "Choosing a service", copy: "Tell us what you’re trying to do. We’ll help you find where to start.", href: "/services", label: "Explore services", contact: whatsappLink("Hi Brixer, I need help choosing the right service for my business."), contactLabel: "Ask on WhatsApp" },
  { title: "An existing order", copy: "Check your latest progress, or send us your order reference for help.", href: "/dashboard/orders", label: "View my orders", contact: whatsappLink("Hi Brixer, I need help with an existing order. My order reference is:"), contactLabel: "Get order help" },
  { title: "A payment question", copy: "Have your payment reference and checkout contact details handy so we can check.", href: "/help#payments", label: "Payment answers", contact: whatsappLink("Hi Brixer, I need help with a payment. My payment reference is:"), contactLabel: "Get payment help" },
  { title: "The office or document delivery", copy: "Find our address or ask about receiving your completed documents.", href: "/office", label: "View our office", contact: "/delivery", contactLabel: "Document delivery" },
];

export function ContactRoutes() {
  return <section className="bg-alt-mint py-16 sm:py-20"><div className="shell">
    <h2 className="display-title max-w-3xl text-balance text-4xl font-bold text-primary sm:text-5xl">What can we help you with?</h2>
    <div className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">{routes.map((route) => <article key={route.title} className="border-t border-primary/20 pt-6"><h3 className="text-xl font-bold text-primary">{route.title}</h3><p className="mt-3 max-w-lg text-sm leading-7 text-muted">{route.copy}</p><div className="mt-4 flex flex-wrap gap-x-6 gap-y-2"><Link href={route.href} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-secondary hover:underline">{route.label}<ArrowUpRight aria-hidden="true" className="size-4" /></Link>{route.contact.startsWith("https:") ? <a href={route.contact} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-secondary hover:underline">{route.contactLabel}<ArrowUpRight aria-hidden="true" className="size-4" /></a> : <Link href={route.contact} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-secondary hover:underline">{route.contactLabel}<ArrowUpRight aria-hidden="true" className="size-4" /></Link>}</div></article>)}</div>
    <div className="mt-10 flex flex-col gap-3 border-t border-primary/20 pt-6 sm:flex-row sm:items-center sm:justify-between"><p className="text-sm text-muted">Have a partnership or business enquiry?</p><a href={emailLink("Partnership enquiry")} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-secondary hover:underline">Email our team<ArrowUpRight aria-hidden="true" className="size-4" /></a></div>
  </div></section>;
}
