import type { Metadata } from "next";
import { z } from "zod";
import {
  CatalogUnconnected,
  PreviewNotice,
} from "../_components/catalog-states";
import { loadCatalog } from "../_lib/load-catalog";
import { StoreExplorer } from "./_components/store-explorer";

export const metadata: Metadata = { title: "Peta toko" };

export default async function MapPage({
  searchParams,
}: {
  searchParams: Promise<{ toko?: string | string[] }>;
}) {
  const slug = z
    .string()
    .catch("")
    .parse((await searchParams).toko);
  const loaded = await loadCatalog();
  const stores = loaded?.catalog.stores ?? [];
  return (
    <div className="grid min-w-0 gap-4">
      <div className="space-y-1">
        <h1 className="text-xl font-bold tracking-tight md:text-2xl">
          Peta toko
        </h1>
        <p className="text-sm text-muted-foreground">
          Pilih pin atau nama toko untuk melihat alamat pengambilannya.
        </p>
      </div>
      {loaded?.isPreview && <PreviewNotice />}
      {!loaded ? (
        <CatalogUnconnected />
      ) : stores.length ? (
        <StoreExplorer
          key={slug}
          stores={stores}
          initialId={stores.find((store) => store.slug === slug)?.id ?? ""}
        />
      ) : (
        <p className="rounded-card border border-border bg-card p-4 text-sm text-muted-foreground">
          Belum ada toko yang terbit di Kemanggisan.
        </p>
      )}
    </div>
  );
}
