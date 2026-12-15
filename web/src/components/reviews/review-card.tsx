
import { cn } from "@/lib/utils";
import { ComponentPropsWithoutRef, ReactNode } from "react";

type ReviewCardProps = Omit<
  ComponentPropsWithoutRef<"li">,
  "children"
> & {
  type: "vid" | "img" | "txt";
  children: ReactNode;
};

function ReviewCard({
  type,
  className,
  children,
  ...props
}: ReviewCardProps) {
  return (
    <li
      {...props}
      className={cn(
        "flex shrink-0 min-h-0 rounded-3xl overflow-hidden border border-alt-sage/25 bg-white shadow-lg",
        type === "vid" && "h-full aspect-9/16",
        type !== "vid" && "h-[calc(50%-0.5rem)] w-76",
        className
      )}
    >
      {children}
    </li>
  );
}

export default ReviewCard;
