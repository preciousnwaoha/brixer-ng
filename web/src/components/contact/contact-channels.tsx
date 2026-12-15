import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/contact-links";

const channels = [
  { title: "WhatsApp", detail: siteConfig.whatsapp, description: "Ask a question or talk through what your business needs.", label: "Chat on WhatsApp", href: whatsappLink("Hi Brixer, I’d like some help with my business."), icon: MessageCircle, external: true },
  { title: "Email", detail: siteConfig.email, description: "Send your enquiry, or include your reference for order support.", label: "Send an email", href: `mailto:${siteConfig.email}`, icon: Mail, external: false },
  { title: "Phone", detail: siteConfig.phone, description: "Reach the team directly when you would prefer to speak.", label: "Call our team", href: `tel:${siteConfig.phone.replace(/\s/g, "")}`, icon: Phone, external: false },
];

export function ContactChannels() {
  return <section aria-label="Direct contact options" className="py-14 sm:py-20"><div className="shell grid gap-5 lg:grid-cols-3">
    {channels.map((channel) => <article key={channel.title} className="flex min-w-0 flex-col rounded-[1.8rem] border border-line p-6 sm:p-8"><div className="flex items-center gap-3"><channel.icon aria-hidden="true" className="size-5 text-secondary" /><h2 className="text-lg font-bold text-primary">{channel.title}</h2></div><p className="mt-5 break-words text-lg font-bold tracking-tight text-primary">{channel.detail}</p><p className="mb-6 mt-3 text-sm leading-7 text-muted">{channel.description}</p><a href={channel.href} target={channel.external ? "_blank" : undefined} rel={channel.external ? "noopener noreferrer" : undefined} className="mt-auto inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-xl bg-secondary px-5 py-3 text-sm font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-secondary-2 active:scale-[.98] focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transform-none">{channel.label}<ArrowUpRight aria-hidden="true" className="size-4" /></a></article>)}
  </div></section>;
}
