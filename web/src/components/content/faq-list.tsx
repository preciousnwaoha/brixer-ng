import Link from "next/link";
import { ArrowUpRight, Link2, Plus } from "lucide-react";
import type { Faq } from "@/config/faqs";
import { cn } from "@/lib/utils";

export function FaqList({ items, prefix, className, permalinks = false }: { items: readonly Faq[]; prefix: string; className?: string; permalinks?: boolean }) {
  return <div className={cn("grid gap-3", className)}>
    {items.map((faq) => <details key={faq.id} id={`${prefix}-${faq.id}`} className="group min-w-0 rounded-2xl border border-line bg-white open:border-primary/25 target:border-secondary target:ring-2 target:ring-secondary/15">
      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 rounded-2xl p-5 text-left text-sm font-bold leading-6 text-primary outline-offset-4 focus-visible:outline-2 sm:p-6 sm:text-base [&::-webkit-details-marker]:hidden">
        {faq.question}<Plus aria-hidden="true" className="size-4 shrink-0 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none" />
      </summary>
      <div className="px-5 pb-6 sm:px-6">
        <p className="max-w-3xl text-sm leading-7 text-muted">{faq.answer}</p>
        {faq.links && <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">{faq.links.map((link) => <Link key={link.href} href={link.href} className="inline-flex min-h-9 items-center gap-1.5 text-sm font-bold text-secondary underline-offset-4 hover:underline focus-visible:underline">{link.label}<ArrowUpRight aria-hidden="true" className="size-3.5" /></Link>)}</div>}
        {permalinks && <a href={`#${prefix}-${faq.id}`} aria-label={`Link to answer: ${faq.question}`} className="mt-3 inline-flex min-h-9 items-center gap-1.5 text-xs text-muted underline-offset-4 hover:text-secondary hover:underline"><Link2 aria-hidden="true" className="size-3.5" />Link to this answer</a>}
      </div>
    </details>)}
  </div>;
}
