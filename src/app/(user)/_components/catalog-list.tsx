"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { categories, type Catalog, type Category } from "../_lib/catalog";
import { ProductGrid, StoreCard } from "./catalog-cards";

const labels = Object.entries(categories) as [Category, string][];

export function CatalogList({
  catalog,
  storesTitle = "Toko di Kemanggisan",
  productsTitle = "Produk di sekitarmu",
}: {
  catalog: Catalog;
  storesTitle?: string;
  productsTitle?: string;
}) {
  const [category, setCategory] = useState<Category | "">("");
  const used = new Set([
    ...catalog.stores.map((store) => store.category),
    ...catalog.products.map((product) => product.store.category),
  ]);
  const filters = labels.filter(([value]) => used.has(value));
  const stores = catalog.stores.filter(
    (store) => !category || store.category === category,
  );
  const products = catalog.products.filter(
    (product) => !category || product.store.category === category,
  );

  return (
    <div className="grid min-w-0 gap-6">
      {filters.length > 1 && (
        <div
          role="group"
          aria-label="Filter kategori"
          className="flex flex-wrap gap-2"
        >
          <Button
            variant="filter"
            size="sm"
            aria-pressed={!category}
            onClick={() => setCategory("")}
          >
            Semua
          </Button>
          {filters.map(([value, label]) => (
            <Button
              key={value}
              variant="filter"
              size="sm"
              aria-label={label}
              aria-pressed={value === category}
              onClick={() => setCategory(value)}
            >
              {value === "warung" ? "Warung" : label}
            </Button>
          ))}
        </div>
      )}
      <p className="sr-only" role="status">
        {stores.length} toko dan {products.length} produk ditampilkan.
      </p>
      {catalog.stores.length > 0 && (
        <section aria-labelledby="daftar-toko" className="grid gap-3">
          <h2 id="daftar-toko" className="text-lg font-bold tracking-tight">
            {storesTitle}
          </h2>
          {stores.length ? (
            <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {stores.map((store) => (
                <li key={store.id} className="min-w-0">
                  <StoreCard store={store} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">
              Tidak ada toko dalam kategori ini.
            </p>
          )}
        </section>
      )}
      {catalog.products.length > 0 && (
        <section aria-labelledby="daftar-produk" className="grid gap-3">
          <h2 id="daftar-produk" className="text-lg font-bold tracking-tight">
            {productsTitle}
          </h2>
          {products.length ? (
            <ProductGrid products={products} />
          ) : (
            <p className="text-sm text-muted-foreground">
              Tidak ada produk dalam kategori ini.
            </p>
          )}
        </section>
      )}
    </div>
  );
}
