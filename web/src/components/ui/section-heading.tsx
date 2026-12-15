import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  copy,
  align = "left",
  inverse = false,
}: {
  title: string;
  copy?: string;
  align?: "left" | "center";
  inverse?: boolean;
}) {
  return (
    <div
      className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}
    >
      <h2
        className={cn(
          "display-title text-balance text-4xl font-bold leading-[1.08] sm:text-5xl",
          inverse ? "text-white" : "text-[#121816]",
        )}
      >
        {title}
      </h2>
      {copy && (
        <p
          className={cn(
            "mt-5 text-base leading-7 sm:text-lg",
            inverse ? "text-white/70" : "text-muted",
          )}
        >
          {copy}
        </p>
      )}
    </div>
  );
}
