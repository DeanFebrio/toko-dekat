import Link from "next/link";
import { connection } from "next/server";
import { buttonVariants } from "@/components/ui/button";
import { readAdminAccess } from "../_lib/admin-access";

const accessMessages = {
  setup: "Hubungkan Supabase untuk memeriksa akun dan keanggotaan toko.",
  "sign-in":
    "Masuk dengan akun pemilik atau petugas untuk membuka halaman ini.",
  "no-membership":
    "Akun ini belum terdaftar sebagai pemilik atau petugas toko. Hubungi pengelola TokoDekat.",
  error:
    "Akses toko tidak dapat diperiksa. Muat ulang halaman atau hubungi pengelola.",
};

export async function AdminPage({
  title,
  description = "Fitur ini masih disiapkan.",
}: {
  title: string;
  description?: string;
}) {
  await connection();
  const access = await readAdminAccess();
  return (
    <section className="grid justify-items-start gap-4 rounded-admin border border-border bg-card p-6">
      <div className="space-y-1">
        <h1 className="text-xl font-bold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">
          {access === "member" ? description : accessMessages[access]}
        </p>
      </div>
      {access === "sign-in" && (
        <Link href="/masuk" className={buttonVariants()}>
          Buka halaman masuk
        </Link>
      )}
      {process.env.NODE_ENV === "development" && (
        <Link
          href="/admin/pratinjau/pesanan"
          className={buttonVariants({ variant: "outline" })}
        >
          Buka pratinjau antrean
        </Link>
      )}
    </section>
  );
}
