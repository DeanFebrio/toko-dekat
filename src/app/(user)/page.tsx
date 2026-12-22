import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { CatalogList } from "./_components/catalog-list";
import {
  CatalogSkeleton,
  CatalogUnconnected,
  PreviewNotice,
} from "./_components/catalog-states";
import { Discovery } from "./_components/discovery";
import { loadCatalog } from "./_lib/load-catalog";

export const metadata: Metadata = { title: "Jelajahi" };

async function CatalogContent() {
  // Outside the catch below, which must not swallow this dynamic-rendering signal.
  await connection();
  const loaded = await loadCatalog().catch((error: unknown) => {
    console.error(error);
    return undefined;
  });
  if (loaded === undefined) {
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
  if (!loaded) return <CatalogUnconnected />;

  const { catalog, isPreview } = loaded;
  return (
    <div className="grid gap-3">
      {isPreview && <PreviewNotice />}
      {catalog.stores.length ? (
        <CatalogList catalog={catalog} />
      ) : (
        <p className="rounded-card border border-border bg-card p-4 text-sm text-muted-foreground">
          Belum ada toko yang terbit di Kemanggisan.
        </p>
      )}
    </div>
  );
}

export default function ExplorePage() {
  return (
    <div className="grid min-w-0 gap-6">
      <Discovery />
      <Suspense fallback={<CatalogSkeleton />}>
        <CatalogContent />
      </Suspense>
    </div>
  );
}
