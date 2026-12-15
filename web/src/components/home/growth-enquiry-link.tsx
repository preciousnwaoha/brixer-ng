import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { growthEnquiryMessage } from "@/config/growth";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function GrowthEnquiryLink({
  children = "Let’s talk on WhatsApp",
  message = growthEnquiryMessage,
  className,
}: {
  children?: ReactNode;
  message?: string;
  className?: string;
}) {
  const number = siteConfig.whatsapp.replace(/\D/g, "");

  return (
    <a
      href={`https://wa.me/${number}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex min-h-14 items-center justify-center gap-2.5 rounded-xl bg-secondary px-5 py-4 text-sm font-bold text-alt-cream transition duration-200 hover:-translate-y-0.5 hover:bg-secondary-2 hover:shadow-[0_8px_24px_rgba(82,183,136,.15)] active:translate-y-0 active:scale-[.98] focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transform-none sm:px-7",
        className,
      )}
    >
      <MessageCircle aria-hidden="true" className="size-4 shrink-0" />
      {children}
    </a>
  );
}
