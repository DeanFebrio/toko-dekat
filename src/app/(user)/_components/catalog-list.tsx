"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/shared/icon";
import { rupiah } from "@/components/shared/rupiah";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  categories,
  type Catalog,
  type Category,
  type Product,
  type Store,
} from "../_lib/catalog";

const filters = Object.entries(categories) as [Category, string][];
const categoryIcon: Record<Category, string> = {
  kuliner: "restaurant",
  warung: "shopping_basket",
  pakaian: "checkroom",
};

function CatalogPhoto({
  src,
  category,
  product = false,
  loading = "lazy",
  fetchPriority,
}: {
  src: string | null;
  category: Category;
  product?: boolean;
  loading?: "eager" | "lazy";
  fetchPriority?: "high";
}) {
  return (
    <div
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-control bg-muted text-muted-foreground",
        product ? "aspect-4/3 w-full" : "size-16",
      )}
    >
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          unoptimized
          loading={loading}
          fetchPriority={fetchPriority}
          className="object-cover"
        />
      ) : (
        <Icon
          name={product ? categoryIcon[category] : "storefront"}
          className={product ? "text-[32px]!" : "text-[24px]!"}
        />
      )}
    </div>
  );
}

function StoreCard({ store }: { store: Store }) {
  return (
    <Link
      href={`/toko/${store.slug}`}
      aria-describedby="catalog-detail-status"
      className="flex h-full items-center gap-3 rounded-card border border-border bg-card p-3 transition-colors hover:bg-muted active:bg-border"
    >
      <CatalogPhoto src={store.photo} category={store.category} />
      <div className="min-w-0 flex-1 space-y-1">
        <h3 className="text-base leading-[22px] font-semibold wrap-break-word">
          {store.name}
        </h3>
        <p className="text-xs leading-[18px] text-muted-foreground">
          {categories[store.category]}
        </p>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <Badge
            className={
              store.accepts_orders
                ? "bg-success text-success-ink"
                : "bg-muted text-muted-foreground"
            }
          >
            {store.accepts_orders ? "Terima pesanan" : "Pesanan tutup"}
          </Badge>
          <p className="text-xs text-muted-foreground tabular-nums">
            {store.hours_label}
          </p>
        </div>
      </div>
      <Icon name="chevron_right" className="text-muted-foreground" />
    </Link>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <article className="flex min-w-0 flex-col rounded-card border border-border bg-card p-2">
      <CatalogPhoto
        src={product.photo}
        category={product.store.category}
        loading={index < 4 ? "eager" : "lazy"}
        fetchPriority={index === 0 ? "high" : undefined}
        product
      />
      <div className="flex flex-1 flex-col justify-between gap-2 px-1 pt-3 pb-1">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold wrap-break-word">
            {product.name}
          </h3>
          <p className="text-xs leading-[18px] text-muted-foreground">
            {product.store.name}
          </p>
          {!product.is_available && (
            <Badge className="bg-warning text-warning-ink">Habis</Badge>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-1">
          <span className="text-sm font-semibold tabular-nums">
            {rupiah(product.price_rupiah)}
          </span>
          <Link
            href={`/toko/${product.store.slug}/produk/${product.slug}`}
            aria-label={`Detail ${product.name}`}
            aria-describedby="catalog-detail-status"
            className={buttonVariants({ size: "sm", variant: "outline" })}
          >
            Detail
          </Link>
        </div>
      </div>
    </article>
  );
}

export function CatalogList({ catalog }: { catalog: Catalog }) {
  const [category, setCategory] = useState<Category | "">("");
  const [showAllStores, setShowAllStores] = useState(false);
  const stores = catalog.stores.filter(
    (store) => !category || store.category === category,
  );
  const products = catalog.products.filter(
    (product) => !category || product.store.category === category,
  );
  return (
    <div className="grid min-w-0 gap-6">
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
      <p className="sr-only" role="status">
        {stores.length} toko dan {products.length} produk ditemukan.
      </p>
      <section aria-labelledby="toko-terdekat" className="grid gap-3">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <div>
            <h2 id="toko-terdekat" className="text-lg font-bold tracking-tight">
              Toko terdekat
            </h2>
            <p
              id="catalog-detail-status"
              className="text-xs text-muted-foreground"
            >
              Detail toko dan produk disiapkan
            </p>
          </div>
          {stores.length > 1 && (
            <Button
              variant="outline"
              size="sm"
              className="md:hidden"
              aria-expanded={showAllStores}
              aria-controls="toko-sekitar-list"
              onClick={() => setShowAllStores((expanded) => !expanded)}
            >
              {showAllStores ? "Ringkas daftar" : `Lihat ${stores.length} toko`}
            </Button>
          )}
        </div>
        {stores.length ? (
          <ul
            id="toko-sekitar-list"
            className="grid gap-3 md:grid-cols-2 lg:grid-cols-3"
          >
            {stores.map((store, index) => (
              <li
                key={store.id}
                className={cn(
                  "min-w-0",
                  index > 0 && !showAllStores && "hidden md:list-item",
                )}
              >
                <StoreCard store={store} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-card border border-border bg-card p-4 text-sm text-muted-foreground">
            Belum ada toko dalam kategori ini.
          </p>
        )}
      </section>
      <section aria-labelledby="produk-sekitar" className="grid gap-3">
        <h2 id="produk-sekitar" className="text-lg font-bold tracking-tight">
          Produk di sekitarmu
        </h2>
        {products.length ? (
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {products.map((product, index) => (
              <ProductCard
                key={`${product.store.id}/${product.slug}`}
                product={product}
                index={index}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-card border border-border bg-card p-4 text-sm text-muted-foreground">
            Belum ada produk dalam kategori ini.
          </p>
        )}
      </section>
      {category && (!stores.length || !products.length) && (
        <Button
          className="justify-self-start"
          variant="outline"
          onClick={() => setCategory("")}
        >
          Hapus filter
        </Button>
      )}
    </div>
  );
}
