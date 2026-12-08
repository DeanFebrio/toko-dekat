import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { CatalogList } from "./_components/catalog-list";
import { Discovery } from "./_components/discovery";
import { readCatalog } from "./_lib/read-catalog";

export const metadata: Metadata = { title: "Jelajahi" };

async function CatalogContent() {
  await connection();
  const catalog = await readCatalog();
  if (catalog) return <CatalogList catalog={catalog} />;

  if (process.env.NODE_ENV === "development") {
    const { catalogFixture } = await import("./_lib/catalog-fixture");
    return (
      <>
        <p className="-mb-2 rounded-chip bg-warning px-3 py-2 text-xs font-semibold text-warning-ink">
          Pratinjau lokal · Katalog memakai data contoh.
        </p>
        <CatalogList catalog={catalogFixture} />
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
