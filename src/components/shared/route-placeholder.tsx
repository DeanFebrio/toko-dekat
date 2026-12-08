import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export function RoutePlaceholder({
  title,
  description = "Fitur ini masih disiapkan.",
  backHref = "/",
  backLabel = "Kembali ke Jelajahi",
}: {
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <section className="grid justify-items-start gap-4 rounded-admin border border-border bg-card p-6">
      <div className="space-y-1">
        <h1 className="text-xl font-bold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <Link href={backHref} className={buttonVariants({ variant: "outline" })}>
        {backLabel}
      </Link>
    </section>
  );
}
