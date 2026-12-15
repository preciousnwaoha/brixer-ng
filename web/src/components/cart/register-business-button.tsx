"use client";

import { type ComponentProps, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCart } from "./cart-provider";

export function RegisterBusinessButton({
  variant = "primary",
  className,
}: Pick<ComponentProps<typeof Button>, "variant" | "className">) {
  const cart = useCart();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function register() {
    if (!cart.ready || pending) return;
    cart.ensureRegistration();
    startTransition(() => router.push("/cart"));
  }

  return (
    <Button
      type="button"
      variant={variant}
      disabled={!cart.ready || pending}
      onClick={register}
      className={cn("shrink-0 whitespace-nowrap hover:-translate-y-0.5 active:translate-y-0 active:scale-[.98] motion-reduce:transform-none", className)}
    >
      Register my business <ArrowRight aria-hidden="true" className="size-4" />
    </Button>
  );
}
