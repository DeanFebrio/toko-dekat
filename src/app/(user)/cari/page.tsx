import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { z } from "zod";
import { Icon } from "@/components/shared/icon";
import { buttonVariants } from "@/components/ui/button";
import { CatalogList } from "../_components/catalog-list";
import {
  CatalogSkeleton,
  CatalogUnconnected,
  PreviewNotice,
} from "../_components/catalog-states";
import { SearchForm } from "../_components/search-form";
import { searchCatalog } from "../_lib/catalog";
import { loadCatalog } from "../_lib/load-catalog";

export const metadata: Metadata = { title: "Hasil pencarian" };

async function SearchResults({ query }: { query: string }) {
  const loaded = await loadCatalog();
  if (!loaded) return <CatalogUnconnected />;

  const results = searchCatalog(loaded.catalog, query);
  if (!results.stores.length && !results.products.length) {
    return (
      <section className="grid justify-items-start gap-3 rounded-card border border-border bg-card p-4 md:p-6">
        <Icon
          name="search_off"
          className="text-[32px]! text-muted-foreground"
        />
        <div className="space-y-1">
          <h2 className="text-base font-semibold">Belum ada yang cocok</h2>
          <p className="text-sm text-muted-foreground">
            Periksa ejaan atau coba kata yang lebih pendek.
          </p>
        </div>
        <Link href="/" className={buttonVariants({ variant: "outline" })}>
          Lihat semua toko dan produk
        </Link>
      </section>
    );
  }
  return (
    <div className="grid gap-3">
      {loaded.isPreview && <PreviewNotice />}
      <CatalogList
        catalog={results}
        storesTitle={`${results.stores.length} toko`}
        productsTitle={`${results.products.length} produk`}
      />
    </div>
  );
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const query = z
    .string()
    .trim()
    .max(80)
    .catch("")
    .parse((await searchParams).q);
  return (
    <div className="grid min-w-0 gap-6">
      <div className="grid gap-4">
        <h1 className="text-xl font-bold tracking-tight wrap-anywhere md:text-2xl">
          {query ? `Hasil untuk “${query}”` : "Cari di Kemanggisan"}
        </h1>
        <SearchForm query={query} />
      </div>
      {query ? (
        <Suspense key={query} fallback={<CatalogSkeleton />}>
          <SearchResults query={query} />
        </Suspense>
      ) : (
        <p className="text-sm text-muted-foreground">
          Ketik nama produk atau toko, atau{" "}
          <Link
            href="/"
            className="font-semibold text-foreground underline underline-offset-2"
          >
            lihat semua toko
          </Link>
          .
        </p>
      )}
    </div>
  );
}
