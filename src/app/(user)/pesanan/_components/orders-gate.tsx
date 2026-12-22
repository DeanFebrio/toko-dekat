import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

/** Shown instead of orders when Supabase is missing or the buyer is signed out. */
export function OrdersGate({
  kind,
  next,
}: {
  kind: "setup" | "sign-in";
  next: string;
}) {
  if (kind === "setup")
    return (
      <p className="rounded-control border border-border bg-card p-4 text-sm text-muted-foreground">
        Pesanan belum terhubung. Pengelola perlu menyiapkan koneksi Supabase.
      </p>
    );
  return (
    <section className="grid justify-items-start gap-3 rounded-card border border-border bg-card p-4">
      <div className="space-y-1">
        <h2 className="font-semibold">Masuk untuk melihat pesanan</h2>
        <p className="text-sm text-muted-foreground">
          Pesanan hanya dapat dibuka oleh akun yang membuatnya.
        </p>
      </div>
      <Link
        href={`/masuk?next=${encodeURIComponent(next)}`}
        className={buttonVariants()}
      >
        Masuk
      </Link>
    </section>
  );
}
