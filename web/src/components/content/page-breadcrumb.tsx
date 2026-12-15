import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function PageBreadcrumb({ current }: { current: string }) {
  return <nav aria-label="Breadcrumb" className="mb-8 text-xs font-medium sm:mb-10">
    <ol className="flex flex-wrap items-center gap-2 text-muted">
      <li><Link href="/" className="inline-flex min-h-8 items-center underline-offset-4 hover:text-primary hover:underline">Home</Link></li>
      <li aria-hidden="true"><ChevronRight className="size-3" /></li>
      <li aria-current="page" className="text-primary">{current}</li>
    </ol>
  </nav>;
}
