import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn(
        "min-h-12 w-full min-w-0 rounded-control border border-input bg-card px-3 text-base text-foreground placeholder:text-muted-foreground disabled:opacity-50 sm:text-sm",
        className,
      )}
      {...props}
    />
  );
}
