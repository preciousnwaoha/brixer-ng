import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { brandAssets } from "@/config/brand";

export function Logo({ inverse = false, compact = false, className }: { inverse?: boolean; compact?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${brandAssets.name} home`}
      className={cn("inline-flex min-h-11 shrink-0 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4", compact ? "w-11" : "w-36 sm:w-40", className)}
    >
      <Image
        src={compact ? brandAssets.icon : inverse ? brandAssets.inverse : brandAssets.primary}
        alt=""
        aria-hidden="true"
        width={compact ? 64 : brandAssets.width}
        height={compact ? 64 : brandAssets.height}
        loading="eager"
        unoptimized
        className="h-auto w-full"
      />
    </Link>
  );
}
