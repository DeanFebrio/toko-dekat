import Image from "next/image";
import { Icon } from "@/components/shared/icon";
import { cn } from "@/lib/utils";

export function StorePhoto({
  src,
  className,
}: {
  src: string | null;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-control bg-muted text-muted-foreground",
        className,
      )}
    >
      {src ? (
        <Image src={src} alt="" fill unoptimized className="object-cover" />
      ) : (
        <Icon name="storefront" className="text-[24px]!" />
      )}
    </div>
  );
}
