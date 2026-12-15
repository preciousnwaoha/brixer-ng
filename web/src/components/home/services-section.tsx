import { getCatalogue } from "@/lib/catalogue";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceGrid } from "@/components/services/service-grid";
import { ServiceActions } from "@/components/services/service-actions";

export async function ServicesSection() {
  let services;
  try {
    services = await getCatalogue();
  } catch {
    return (
      <section id="services" className="bg-alt-mint py-16">
        <div className="shell">
          <h2 className="text-3xl font-bold text-primary">Our services</h2>
          <p className="mt-4 text-sm">
            Service prices are temporarily unavailable. Please try again shortly
            or contact our team.
          </p>
        </div>
      </section>
    );
  }
  return (
    <section className="bg-alt-mint py-16 sm:py-16" id="services">
      <div className="shell">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <SectionHeading
            title="Every compliance service your business needs."
          />
          <div className="lg:pb-2">
            <p className="max-w-xl text-base leading-7 text-muted">
              From company registration to brand protection. Choose services,
              make payment, and track every step.
            </p>
          </div>
        </div>
        <div className="mt-8">
          <ServiceGrid services={services} />
        </div>
        <ServiceActions />
      </div>
    </section>
  );
}
