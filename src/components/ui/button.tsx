import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-control text-sm font-semibold transition-colors disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-zinc-800 active:bg-zinc-700",
        outline:
          "border border-input bg-card text-foreground hover:bg-muted active:bg-border",
        map: "bg-map text-white hover:bg-blue-800 active:bg-blue-900",
        filter:
          "rounded-chip border border-input bg-card text-foreground hover:bg-muted active:bg-border aria-pressed:border-map aria-pressed:bg-accent aria-pressed:text-accent-foreground",
      },
      size: {
        default: "px-4 py-2",
        sm: "px-3 py-2 text-xs",
        lg: "min-h-12 px-4 py-2",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ComponentProps<"button"> & VariantProps<typeof buttonVariants>) {
  return (
    <button
      type={type}
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
