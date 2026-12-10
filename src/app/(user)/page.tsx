import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { CatalogList } from "./_components/catalog-list";
import { Discovery } from "./_components/discovery";
import { readCatalog } from "./_lib/read-catalog";

export const metadata: Metadata = { title: "Jelajahi" };

async function CatalogContent() {
  await connection();
  const catalog = await readCatalog().catch((error: unknown) => {
    console.error(error);
    return undefined;
  });
  if (catalog === undefined) {
    return (
      <section className="grid justify-items-start gap-3 rounded-card border border-border bg-card p-4">
        <h2 className="font-semibold">Katalog gagal dimuat</h2>
        <p role="alert" className="text-sm text-muted-foreground">
          Daftar toko dan produk tidak dapat dimuat. Coba muat ulang katalog.
        </p>
        <form action="/">
          <Button type="submit" variant="outline">
            Muat ulang katalog
          </Button>
        </form>
      </section>
    );
  }
  if (catalog) return <CatalogList catalog={catalog} />;

  if (process.env.NODE_ENV === "development") {
    const { catalogFixture } = await import("./_lib/catalog-fixture");
    return (
      <>
        <div className="grid gap-3">
          <p className="text-xs text-muted-foreground">
            Pratinjau lokal · Data dan foto contoh.{" "}
            <a
              href="/licenses/catalog-preview.txt"
              className="font-semibold underline underline-offset-2"
            >
              Kredit foto
            </a>
          </p>
          <CatalogList catalog={catalogFixture} />
        </div>
      </>
    );
  }

  return (
    <p className="rounded-control border border-border bg-card p-4 text-sm text-muted-foreground">
      Katalog belum terhubung. Pengelola perlu menyiapkan koneksi Supabase.
    </p>
  );
}

export default function ExplorePage() {
  return (
    <div className="grid min-w-0 gap-6">
      <Discovery />
      <Suspense
        fallback={
          <p
            role="status"
            className="rounded-control border border-border bg-card p-4 text-sm"
          >
            Memuat katalog…
          </p>
        }
      >
        <CatalogContent />
      </Suspense>
    </div>
  );
}
