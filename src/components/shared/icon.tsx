import { cn } from "@/lib/utils";

export function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "material-symbols-outlined max-w-[1em] shrink-0 overflow-hidden align-middle",
        className,
      )}
    >
      {name}
    </span>
  );
}
