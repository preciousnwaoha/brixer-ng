import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { RegisterBusinessButton } from "@/components/cart/register-business-button";
import { sectionPortraits } from "@/config/section-portraits";

export function FinalCta() {
  return (
    <section className="noise relative isolate overflow-hidden bg-secondary pb-24 pt-16 text-white sm:pb-24">
      <Image
        {...sectionPortraits.finalCta}
        alt=""
        aria-hidden="true"
        draggable={false}
        sizes="(min-width: 1280px) 224px, (min-width: 1024px) 192px, (min-width: 640px) 160px, 128px"
        className="pointer-events-none absolute -bottom-4 left-0 z-0 h-auto w-32 select-none object-contain sm:w-40 lg:w-48 xl:w-56"
      />
      <div className="shell relative z-10 text-center">
        <ShieldCheck className="mx-auto size-8 text-white/70" />
        <h2 className="display-title mx-auto mt-5 max-w-4xl text-balance text-4xl font-bold leading-tight sm:text-6xl">
          Your business deserves to be protected.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
          Choose the service you need, pay securely, and follow every update
          from one calm dashboard.
        </p>
        <RegisterBusinessButton
          variant="light"
          className="mt-8 px-7 text-secondary"
        />
      </div>
    </section>
  );
}
