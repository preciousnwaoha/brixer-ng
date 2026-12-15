import { BadgeCheck, Landmark, Sparkles } from "lucide-react";
import { ProgressTracker } from "@/components/orders/progress-tracker";

// Retained for future hero layouts; not currently rendered on the homepage.
export function HeroOrdersPreview() {
  return (
    <div className="relative mx-auto w-full max-w-2xl lg:ml-auto ">
      <div className="absolute -inset-5 rotate-2 rounded-[2.4rem] bg-primary/5" />
      <div className="relative rounded-[2rem] border border-white/80 bg-white/90 p-5 shadow-[0_35px_100px_rgba(27,67,50,.18)] backdrop-blur sm:p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-extrabold text-primary">
              Your active orders
            </p>
            <p className="mt-1 text-xs text-muted">
              Everything, in one calm view.
            </p>
          </div>
          <span className="rounded-full bg-alt-mint px-3 py-1.5 text-[11px] font-extrabold text-primary">
            2 in progress
          </span>
        </div>
        <div className="mt-6 rounded-2xl bg-alt-mint p-4 sm:p-5">
          <div className="mb-5 flex items-center justify-between">
            <span className="text-xs font-extrabold text-primary">
              BRX-0892 · LTD registration
            </span>
            <span className="text-[10px] font-bold text-secondary">
              On track
            </span>
          </div>
          <ProgressTracker stage="submitted" />
        </div>
        <div className="mt-4 grid gap-2.5 hidden sm:grid">
          {[
            ["Business Name (BN)", "CAC · 3 hours", "₦35,000", "bg-alt-mint", BadgeCheck],
            ["Trademark registration", "IP · Filing support", "₦75,000", "bg-alt-cream", Sparkles],
            ["Tax clearance certificate", "Tax · FIRS", "₦100,000", "bg-amber-50", Landmark]
          ].map(([name, meta, price, color, Icon]) => (
            <div key={String(name)} className="flex items-center gap-3 rounded-2xl border border-line/70 bg-[#fbfcfb] p-3 sm:p-4">
              <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${color}`}><Icon className="size-4 text-primary" /></span>
              <div className="min-w-0 flex-1"><p className="truncate text-xs font-extrabold text-ink sm:text-sm">{String(name)}</p><p className="text-[11px] text-muted">{String(meta)}</p></div>
              <p className="text-xs font-black text-primary sm:text-sm">{String(price)}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Floating labels */}
      <div className="float-card absolute -right-2 -top-6 rounded-2xl bg-secondary px-4 py-3 text-xs font-extrabold text-white shadow-xl sm:-right-5">
        Free bank account<br />
        with CAC registration
      </div>
      <div className="absolute -bottom-5 left-4 flex items-center gap-2 rounded-2xl border border-line bg-white px-4 py-3 text-xs font-bold text-primary shadow-xl sm:-left-7">
        <span className="grid size-6 place-items-center rounded-full bg-emerald-600 text-white">
          ✓
        </span>
        BN registration complete
      </div>
    </div>
  );
}
