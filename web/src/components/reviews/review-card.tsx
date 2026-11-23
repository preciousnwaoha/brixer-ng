import { cn } from "@/lib/utils";
import { ReactNode } from "react";

function ReviewCard({
    type,
    className,
  children
}: {
    type: "vid" | "img" | "txt";
    className?: string;
  children: ReactNode;
}) {


  return (
    <li className={cn("flex shrink-0 min-h-0 rounded-xl overflow-hidden border border-alt-sage/25 bg-white shadow-lg ", 
        type === "vid" && "h-full aspect-9/16",
        type !== "vid" && "h-1/2 aspect-video ",
        className && className,
    )}>
     {children}
    </li>
  );
}

export default ReviewCard
