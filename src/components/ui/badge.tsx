import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex w-fit items-center rounded-chip px-2 py-1 text-xs font-semibold leading-4",
        className,
      )}
      {...props}
    />
  );
}
