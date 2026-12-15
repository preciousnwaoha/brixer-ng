import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const steps = [
  { title: "Choose with clarity", copy: "See the services, prices and inclusions before you start.", href: "/services", link: "Explore services" },
  { title: "Keep everything together", copy: "Pay securely, submit the requested details and follow your order in one place.", href: "/dashboard/orders", link: "View my orders" },
  { title: "Take your next step", copy: "Access completed documents and get help with what comes next for your business.", href: "/delivery", link: "Document delivery" },
];

const commitments = [
  { title: "Clear before you commit", copy: "Service inclusions and requirements you can read before paying.", href: "/services" },
  { title: "Know what comes next", copy: "Order stages and requests for information in your dashboard.", href: "/#how-it-works" },
  { title: "People you can reach", copy: "A founder, an office and direct ways to contact the team.", href: "/office" },
  { title: "Support beyond registration", copy: "Websites, ads, search visibility and automation as your business grows.", href: "/grow-your-business" },
];

export function AboutStory() {
  return <section className="py-16 sm:py-24">
    <div className="shell">
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-20">
        <h2 className="display-title max-w-xl text-balance text-4xl font-bold leading-tight text-primary sm:text-5xl">The Brand Fixer, now easier to work with.</h2>
        <p className="max-w-xl text-base leading-8 text-muted">Business essentials come with plenty of questions. Brixer brings our services into one place so you can understand your options, see what is needed and take the next step with a team you can reach.</p>
      </div>
      <ol className="mt-12 grid gap-8 sm:mt-16 lg:grid-cols-3 lg:gap-12">{steps.map((step, index) => <li key={step.title} className="border-t border-primary/20 pt-6"><span aria-hidden="true" className="display-title text-4xl text-secondary">0{index + 1}</span><h3 className="mt-5 text-lg font-bold text-primary">{step.title}</h3><p className="mt-3 text-sm leading-7 text-muted">{step.copy}</p><Link href={step.href} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-secondary hover:underline">{step.link}<ArrowUpRight aria-hidden="true" className="size-4" /></Link></li>)}</ol>
      <div className="mt-14 grid gap-x-12 gap-y-8 rounded-[2rem] bg-alt-mint p-7 sm:grid-cols-2 sm:p-10 lg:mt-20">{commitments.map((item) => <Link key={item.title} href={item.href} className="group border-l-2 border-primary/20 pl-5"><h3 className="flex items-center gap-3 text-base font-bold text-primary">{item.title}<ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-secondary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" /></h3><p className="mt-2 max-w-md text-sm leading-7 text-muted">{item.copy}</p></Link>)}</div>
    </div>
  </section>;
}
