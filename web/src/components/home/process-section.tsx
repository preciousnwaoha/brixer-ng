import {
  BadgeCheck,
  ClipboardList,
  CreditCard,
  FileDown,
  SearchCheck,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: SearchCheck,
    title: "Pick your service",
    copy: "See exactly what is included, how much it costs, and how long it should take.",
  },
  {
    icon: CreditCard,
    title: "Pay securely",
    copy: "Pay in full or choose a fixed 50% deposit for eligible services.",
  },
  {
    icon: ClipboardList,
    title: "Complete your details",
    copy: "Claim your order and follow a focused checklist made for your selected service.",
  },
  {
    icon: BadgeCheck,
    title: "We process it",
    copy: "A specialist handles the filing while every stage remains visible in your dashboard.",
  },
  {
    icon: FileDown,
    title: "Receive documents",
    copy: "Get notified and download the completed documents from your private vault.",
  },
];

export function ProcessSection() {
  return (
    <section className="py-16 sm:py-16" id="how-it-works">
      <div className="shell">
        <SectionHeading
          title="How you get your documents."
          copy="Request any service, we process it immediately. You are notified on Call/Whatsapp & Email, and updated through the dashboard at every stage."
          align="center"
        />
        <div className="relative mt-14 grid grid-cols-1 gap-4 sm:auto-rows-fr sm:grid-cols-4 lg:grid-cols-5">
          <div aria-hidden="true" className="pointer-events-none absolute left-[10%] right-[10%] top-12.5 hidden h-px bg-primary/15 lg:block" />
          {steps.map((step, index) => (
            <div
              key={step.title}
              className={cn(
                "group/process grid min-w-0 justify-items-end sm:col-span-2 sm:justify-items-stretch lg:col-span-1",
                index === steps.length - 1 && "sm:col-start-2 lg:col-start-auto",
              )}
            >
              <div
                className={cn(
                  "relative flex min-w-0 gap-3 rounded-2xl sm:rounded-3xl border border-line bg-white p-5 text-left transition-[width,translate] duration-300 ease-out sm:w-auto sm:flex-col sm:text-center lg:border-0 lg:duration-[220ms] motion-safe:lg:group-hover/process:-translate-y-1 motion-reduce:transition-none",
                  index === 3
                    ? "w-[90%] max-sm:group-hover/process:w-full"
                    : "w-full max-sm:group-hover/process:w-[90%]",
                  index === 0 && "bg-primary",
                )}
              >
                <span
                  className={cn(
                    "relative z-10 grid size-15 shrink-0 place-items-center rounded-2xl text-white shadow-lg sm:mx-auto motion-safe:sm:max-lg:group-hover/process:animate-[process-icon-bounce_500ms_ease-out_1]",
                    index === 3 ? "bg-secondary" : "bg-primary",
                    index === 0 && "bg-white text-primary",
                  )}
                >
                  <step.icon className="size-8" strokeWidth={1.5} />
                  <span
                    className={cn(
                      "absolute -right-1 -top-2 grid size-6 place-items-center rounded-full bg-white text-[12px] font-black text-primary ring-1 ring-line",
                      index === 0 && "bg-secondary text-white ring-0",
                    )}
                  >
                    {index + 1}
                  </span>
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className={cn("mb-0 text-base font-extrabold text-primary", index === 0 && "text-white")}>
                    {step.title}
                  </h3>
                  <p className={cn("text-xs leading-5 text-muted", index === 0 && "text-white/70")}>
                    {step.copy}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
