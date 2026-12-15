import Image from "next/image";
import { TrustVideo } from "@/components/content/trust-video";
import { publicBusiness, trustPageVideos } from "@/config/trust-pages";

export function OfficeMedia() {
  return <section className="py-16 sm:py-24"><div className="shell">
    <div className="mb-10 grid gap-5 lg:grid-cols-2"><h2 className="display-title max-w-xl text-balance text-4xl font-bold text-primary sm:text-5xl">People behind your business essentials.</h2><p className="max-w-xl text-base leading-8 text-muted">Get to know The Brand Fixer. Whether you start online or come to our Gwarinpa office, it’s the same business and the same team you can reach.</p></div>
    <div className="grid items-start gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
      <figure className="mx-auto w-full max-w-md"><div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-alt-mint"><Image src={publicBusiness.officePortrait} alt="Princess Kingsley in a green suit" fill sizes="(min-width: 1024px) 420px, (min-width: 640px) 448px, 90vw" className="object-cover object-top" /></div><figcaption className="mt-4 text-sm text-muted">{publicBusiness.founder} · The Brand Fixer</figcaption></figure>
      <div className="grid gap-8 rounded-[2rem] bg-alt-mint px-6 py-8 text-muted sm:grid-cols-2 sm:gap-4 sm:px-5 lg:px-6"><TrustVideo video={trustPageVideos.office} /><TrustVideo video={trustPageVideos.officeMore} /></div>
    </div>
  </div></section>;
}
