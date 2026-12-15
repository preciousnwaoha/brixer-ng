"use client";
import { useEffect, useRef } from "react";
import { useCart } from "@/components/cart/cart-provider";
import { Minus, Plus, Clock3 } from "lucide-react";
import type { ServiceDefinition } from "@/types";
import { formatNaira } from "@/lib/utils";
import { ServiceIcon } from "@/components/ui/service-icon";

export function ServiceCard({ service }: { service: ServiceDefinition }) {
  const cart = useCart();
  const quantity = cart.quantity(service.code);
  const addAnimation = useRef<Animation | null>(null);

  useEffect(() => () => addAnimation.current?.cancel(), []);

  function addService(button: HTMLButtonElement) {
    if (!service.available || quantity >= 20) return;
    cart.change(service.code, 1);
    addAnimation.current?.cancel();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !button.animate) return;
    const animation = button.animate([
      { transform: "translateY(0) scale(1)", offset: 0 },
      { transform: "translateY(1px) scale(.96)", offset: 0.2 },
      { transform: "translateY(-2px) scale(1.03)", offset: 0.6 },
      { transform: "translateY(0) scale(1)", offset: 1 },
    ], { duration: 280, easing: "cubic-bezier(.22,.61,.36,1)" });
    addAnimation.current = animation;
    animation.onfinish = () => { if (addAnimation.current === animation) addAnimation.current = null; };
  }
  return (
    <article className="group flex flex-col rounded-[1.6rem] border border-line bg-white p-4 lg:p-5 shadow-[0_12px_35px_rgba(27,67,50,.045)] transition duration-300 motion-safe:hover:-translate-y-1 hover:border-alt-sage hover:shadow-[0_22px_60px_rgba(27,67,50,.13)] motion-reduce:transition-none">
      <div className="inline-flex items-start justify-between  relative ">
        <div className="flex items-center  gap-3 ">
          <ServiceIcon name={service.icon} />
          <div className="flex flex-col items-start lg:hidden">
            <p className=" text-[10px] font-extrabold uppercase tracking-[.17em] text-secondary">
              {service.categoryLabel}
            </p>

            <h3 className=" md:block text-lg font-extrabold tracking-tight text-primary ">
              {service.shortName}
            </h3>
          </div>
        </div>

        <span className="md:absolute md:-top-6 md:-right-6 lg:relative lg:top-auto lg:right-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#f7f8f7] px-3 py-1.5 text-[10px] font-bold text-muted border-none md:border border-alt-sage/40 lg:border-none ">
          <Clock3 className="size-3" />
          {service.timeline}
        </span>
        {/* {!service.available && (
          <span className="absolute -top-6 -right-8 rounded-full bg-alt-cream px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-secondary">
            Coming soon
          </span>
        )} */}
      </div>

      {/* <h3 className="mt-2 md:hidden text-base font-extrabold tracking-tight text-primary">
        {service.shortName}
      </h3> */}

      <div className="hidden flex-col items-start lg:flex">
        <p className="mt-6 text-[10px] font-extrabold uppercase tracking-[.17em] text-secondary">
          {service.categoryLabel}
        </p>
        <h3 className="mt-2 text-xl font-extrabold tracking-tight text-primary">
          {service.shortName}
        </h3>
      </div>

      <p className="mt-3 flex-1 text-[14px] leading-6 text-muted ">
        {service.description}
      </p>
      <div className="mt-3 md:mt-4 flex items-center justify-between gap-3">
        <p className="text-lg font-black text-primary">
          {formatNaira(service.priceKobo)}
        </p>

        <div className="inline-flex items-center gap-1 md:gap-3 rounded-3xl bg-[#121816] text-alt-cream p-1.5 px-3 pr-4 transition-colors duration-[180ms] has-[button:enabled:hover]:bg-secondary has-[button:focus-visible]:bg-secondary motion-reduce:transition-none">
          {quantity > 0 && (
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-full transition-colors duration-[180ms] enabled:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-alt-sage disabled:opacity-40 motion-reduce:transition-none"
              aria-label={`Remove one ${service.shortName}`}
              onClick={() => cart.change(service.code, -1)}
              disabled={quantity <= 0 || !service.available}
            >
              <Minus className="size-5 " />
            </button>
          )}

          {quantity > 0 && (
            <span
              aria-live="polite"
              className="inline-flex justify-center font-bold text-base  w-4 "
            >
              {quantity}
            </span>
          )}

          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-full transition-colors duration-[180ms] enabled:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-alt-sage disabled:opacity-40 motion-reduce:transition-none"
            disabled={quantity >= 20 || !service.available}
            aria-label={`Add one ${service.shortName}`}
            onClick={(event) => addService(event.currentTarget)}
          >
            <Plus className="size-5" />
            {service.available ? (quantity ? "Add" : "Select") : "Soon"}
          </button>
        </div>
      </div>
    </article>
  );
}
