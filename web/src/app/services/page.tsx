export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/public-shell";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceGrid } from "@/components/services/service-grid";
import { ServiceActions } from "@/components/services/service-actions";
import { BusinessGrowthSection } from "@/components/home/business-growth-section";
import { FinalCta } from "@/components/home/final-cta";
import { getCatalogue } from "@/lib/catalogue";

export const metadata: Metadata = { title: "Business compliance services", description: "Explore CAC, trademark, tax, trade, identity and corporate banking support from Brixer." };

export default async function ServicesPage() {
  const services = await getCatalogue();
  return (
    <PublicShell>
      <section className="noise border-b border-line bg-alt-mint py-16 sm:py-24">
        <div className="shell"><SectionHeading title="One platform. Every essential next step." copy="Transparent pricing, clear timelines, and a secure dashboard for every order." /></div>
      </section>
      <section id="services" className="py-16 sm:py-24">
        <div className="shell">
          <ServiceGrid services={services} />
          <ServiceActions />
        </div>
      </section>
      <BusinessGrowthSection />
      <FinalCta />
    </PublicShell>
  );
}
