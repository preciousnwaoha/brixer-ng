import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import registration from "@/components/reviews/images/review-2.jpg";
import banking from "@/components/reviews/images/review-1.jpg";
import documents from "@/components/reviews/images/review-3.jpg";

const examples = [
  { image: registration, title: "Registration documents", copy: "A look at completed company documents shared with a client." },
  { image: banking, title: "Business bank-account support", copy: "Support with a company account-opening request alongside registration." },
  { image: documents, title: "Completed documents, shared", copy: "Another example of document handover from The Brand Fixer." },
];

export function ClientWork() {
  return <section className="py-16 sm:py-24"><div className="shell">
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><h2 className="display-title text-4xl font-bold text-primary sm:text-5xl">From our client work.</h2><p className="mt-5 max-w-2xl text-base leading-7 text-muted">Examples already shared by The Brand Fixer, from registration documents to bank-account support.</p></div><Link href="/#reviews" className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-bold text-secondary hover:underline">More client stories<ArrowUpRight aria-hidden="true" className="size-4" /></Link></div>
    <div className="mt-10 grid gap-8 sm:grid-cols-3">{examples.map((example) => <figure key={example.title} className="min-w-0"><a href={example.image.src} target="_blank" rel="noopener noreferrer" aria-label={`View larger image: ${example.title}`} className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-alt-mint focus-visible:outline-2 focus-visible:outline-offset-4"><Image src={example.image} alt={example.copy} fill sizes="(min-width: 1024px) 340px, (min-width: 640px) 30vw, 90vw" className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.025] motion-reduce:transform-none" /><span className="absolute bottom-3 right-3 rounded-full bg-white p-2 text-primary"><ArrowUpRight aria-hidden="true" className="size-4" /></span></a><figcaption className="mt-5"><h3 className="font-bold text-primary">{example.title}</h3><p className="mt-2 text-sm leading-7 text-muted">{example.copy}</p></figcaption></figure>)}</div>
  </div></section>;
}
