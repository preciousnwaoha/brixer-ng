import { ArrowDownRight } from "lucide-react";
import { RegisterBusinessButton } from "@/components/cart/register-business-button";
import { Button } from "@/components/ui/button";

export function ServiceActions() {
  return (
    <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
      <RegisterBusinessButton className="w-full sm:w-auto" />
      <Button href="#business-growth" variant="outline" className="w-full hover:-translate-y-0.5 active:translate-y-0 active:scale-[.98] motion-reduce:transform-none sm:w-auto">
        Website &amp; Meta Ads <ArrowDownRight aria-hidden="true" className="size-4" />
      </Button>
    </div>
  );
}
