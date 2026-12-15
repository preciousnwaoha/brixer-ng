import Link from "next/link";
import { ArrowUpRight, FileDown, PackageCheck } from "lucide-react";

export function DeliveryOptions() {
  return <section className="py-16 sm:py-24"><div className="shell">
    <h2 className="display-title max-w-3xl text-balance text-4xl font-bold text-primary sm:text-5xl">Two ways to receive your documents.</h2>
    <div className="mt-10 grid gap-6 lg:grid-cols-2">
      <article className="rounded-[2rem] bg-alt-mint p-7 sm:p-10"><FileDown aria-hidden="true" className="size-7 text-secondary" /><h3 className="display-title mt-6 text-3xl font-bold text-primary sm:text-4xl">Digital documents</h3><p className="mt-5 text-base leading-8 text-muted">Access your completed files in your private Brixer dashboard. Downloads become available when the documents have been released, the service is completed and that item is fully paid.</p><Link href="/dashboard" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-secondary hover:underline">Open my document vault<ArrowUpRight aria-hidden="true" className="size-4" /></Link></article>
      <article className="rounded-[2rem] border border-line bg-white p-7 sm:p-10"><PackageCheck aria-hidden="true" className="size-7 text-secondary" /><h3 className="display-title mt-6 text-3xl font-bold text-primary sm:text-4xl">Physical copies &amp; delivery</h3><p className="mt-5 text-base leading-8 text-muted">Need documents sent to you? Ask about the physical items available for your service. We confirm the delivery arrangements and charges based on your location before you pay for delivery.</p><Link href="/contact" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-secondary hover:underline">Ask about physical copies<ArrowUpRight aria-hidden="true" className="size-4" /></Link></article>
    </div>
  </div></section>;
}
