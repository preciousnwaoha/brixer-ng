import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { siteConfig } from "@/config/site";

const columns = [
  { title: "Services", links: [["Business Name", "/services/business-name"], ["LTD Registration", "/services/limited-company"], ["NGO / IT", "/services/ngo-standard"], ["Trademark", "/services/trademark"], ["Tax Clearance", "/services/tax-clearance"], ["Websites, ads & SEO", "/grow-your-business"]] },
  { title: "Company", links: [["About Brixer", "/about"], ["Our office", "/office"], ["How it works", "/#how-it-works"], ["Partner banks", "/#banking"], ["Referral programme", "/referrals"], ["Careers", "/careers"]] },
  { title: "Support", links: [["Help centre", "/help"], ["Contact us", "/contact"], ["Document delivery", "/delivery"], ["Track my order", "/login"], ["Refund policy", "/refund-policy"], ["Privacy policy", "/privacy"], ["Terms of use", "/terms"]] }
];

export function Footer() {
  return (
    <footer id="contact" className="bg-[#121816] text-white/60">
      <div className="shell grid gap-12 py-16 lg:grid-cols-[1.4fr_2fr] lg:py-20">
        <div>
          <Logo inverse className="w-48 sm:w-56" />
          <div id="office" className="mt-7"><h3 className="font-bold text-white">Our Office</h3><p className="mt-2 text-sm leading-6">{siteConfig.officeLocation}</p></div>
          <p className="mt-5 max-w-sm text-sm leading-7">{siteConfig.description} CAC registration, trademark, tax and banking support—handled in one calm, trackable place.</p>
          <a className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white" href={`mailto:${siteConfig.email}`}>{siteConfig.email}<ArrowUpRight className="size-4" /></a>
          <div className="mt-4 text-sm">
            <p>Phone &amp; WhatsApp</p>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                className="inline-flex min-h-11 items-center font-bold text-white transition hover:text-alt-sage"
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              >
                {siteConfig.phone}
              </a>
              <a
                className="inline-flex min-h-11 items-center gap-2 font-bold text-white transition hover:text-alt-sage"
                href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-5 text-xs font-extrabold uppercase tracking-[.18em] text-white">{column.title}</h3>
              <ul className="grid gap-3 text-sm">
                {column.links.map(([label, href]) => <li key={href}><Link className="transition hover:text-alt-sage" href={href}>{label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="shell flex flex-col gap-4 border-t border-white/10 py-7 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Brixer. A product of {siteConfig.company}. All rights reserved.</p>
        <div className="flex items-center gap-5"><span>{siteConfig.location}</span><Instagram className="size-4" /><Linkedin className="size-4" /></div>
      </div>
    </footer>
  );
}
