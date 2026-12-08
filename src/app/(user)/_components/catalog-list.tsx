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
}: {
  src: string | null;
  category: Category;
  product?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-control bg-muted text-muted-foreground",
        product ? "aspect-4/3 w-full" : "size-16",
      )}
    >
      {src ? (
        <Image src={src} alt="" fill unoptimized className="object-cover" />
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
        <Badge
          className={
            store.accepts_orders
              ? "bg-success text-success-ink"
              : "bg-muted text-muted-foreground"
          }
        >
          {store.accepts_orders ? "Buka" : "Pesanan tutup"} ·{" "}
          {store.hours_label}
        </Badge>
      </div>
      <Icon name="chevron_right" className="text-muted-foreground" />
    </Link>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex min-w-0 flex-col rounded-card border border-border bg-card p-2">
      <CatalogPhoto
        src={product.photo}
        category={product.store.category}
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
            aria-label={`Lihat ${product.name}`}
            className={buttonVariants({ size: "icon" })}
          >
            <Icon name="arrow_forward" className="text-[20px]!" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function CatalogList({ catalog }: { catalog: Catalog }) {
  const [category, setCategory] = useState<Category | "">("");
  const stores = catalog.stores.filter(
    (store) => !category || store.category === category,
  );
  const products = catalog.products.filter(
    (product) => !category || product.store.category === category,
  );
  const openStores = stores.filter((store) => store.accepts_orders).length;

  return (
    <>
      <div
        role="group"
        aria-label="Filter kategori"
        className="-mx-4 flex min-w-0 gap-2 overflow-x-auto px-4 pt-1 pb-2 [scrollbar-width:thin] md:mx-0 md:flex-wrap md:px-1"
      >
        <Button
          variant="filter"
          aria-pressed={!category}
          onClick={() => setCategory("")}
        >
          Semua
        </Button>
        {filters.map(([value, label]) => (
          <Button
            key={value}
            variant="filter"
            aria-pressed={value === category}
            onClick={() => setCategory(value)}
          >
            {label}
          </Button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {stores.length} toko dan {products.length} produk ditemukan.
      </p>
      <section aria-labelledby="toko-terdekat" className="grid gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="toko-terdekat" className="text-lg font-bold tracking-tight">
            Toko terdekat
          </h2>
          <p className="text-xs text-muted-foreground">
            {openStores} toko buka
          </p>
        </div>
        {stores.length ? (
          <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {stores.map((store) => (
              <li key={store.id} className="min-w-0">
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
            {products.map((product) => (
              <ProductCard
                key={`${product.store.id}/${product.slug}`}
                product={product}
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
    </>
  );
}
