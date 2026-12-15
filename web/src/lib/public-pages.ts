import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { publicBusiness } from "@/config/trust-pages";
import { brandAssets } from "@/config/brand";

export function publicPageMetadata(title: string, description: string, path: string): Metadata {
  const images = [{ url: publicBusiness.portrait, width: 902, height: 876, alt: `${publicBusiness.founder}, founder of The Brand Fixer` }];
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title: `${title} | Brixer`, description, url: path, type: "website", locale: "en_NG", siteName: "Brixer", images },
    twitter: { card: "summary_large_image", title: `${title} | Brixer`, description, images: [publicBusiness.portrait] },
  };
}

export function publicPageSchema(title: string, description: string, path: string) {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? `https://${siteConfig.domain}`).replace(/\/$/, "");
  const businessId = `${base}/#business`;
  const founderId = `${base}/about#princess-kingsley`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService", "@id": businessId, name: siteConfig.name, alternateName: siteConfig.company,
        url: base, description: siteConfig.description, telephone: siteConfig.phone, email: siteConfig.email,
        image: `${base}${publicBusiness.portrait}`, founder: { "@id": founderId },
        logo: { "@type": "ImageObject", url: `${base}${brandAssets.png}`, width: 2048, height: 583 },
        address: { "@type": "PostalAddress", streetAddress: siteConfig.officeLocation, addressLocality: "Abuja", addressCountry: "NG" },
      },
      { "@type": "Person", "@id": founderId, name: publicBusiness.founder, jobTitle: "Founder", worksFor: { "@id": businessId }, image: `${base}${publicBusiness.portrait}`, url: `${base}/about` },
      { "@type": path === "/help" ? "CollectionPage" : "WebPage", "@id": `${base}${path}#page`, url: `${base}${path}`, name: title, description, about: { "@id": businessId }, breadcrumb: { "@id": `${base}${path}#breadcrumbs` } },
      { "@type": "BreadcrumbList", "@id": `${base}${path}#breadcrumbs`, itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: base },
        { "@type": "ListItem", position: 2, name: title, item: `${base}${path}` },
      ] },
    ],
  };
}
