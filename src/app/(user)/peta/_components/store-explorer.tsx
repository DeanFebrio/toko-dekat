"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { Icon } from "@/components/shared/icon";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CatalogPhoto, StoreStatus } from "../../_components/catalog-cards";
import { CategoryFilter } from "../../_components/category-filter";
import {
  categories,
  hasMapPoint,
  type Category,
  type Store,
} from "../../_lib/catalog";
import { StoreMap } from "./store-map";

export function StoreExplorer({
  stores,
  initialId,
}: {
  stores: Store[];
  initialId: string;
}) {
  const [category, setCategory] = useState<Category | "">("");
  const [selectedId, setSelectedId] = useState(initialId);
  const mapArea = useRef<HTMLDivElement>(null);
  const visible = useMemo(
    () => stores.filter((store) => !category || store.category === category),
    [stores, category],
  );
  const selected = visible.find((store) => store.id === selectedId);

  function selectFromList(store: Store) {
    setSelectedId(store.id);
    if (hasMapPoint(store))
      mapArea.current?.scrollIntoView({ block: "nearest" });
  }

  return (
    <div className="grid min-w-0 gap-4">
      <CategoryFilter
        used={new Set(stores.map((store) => store.category))}
        value={category}
        onChange={setCategory}
      />
      <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <div
          ref={mapArea}
          className="relative isolate h-[52dvh] min-h-96 scroll-mt-20 overflow-hidden rounded-card border border-border bg-muted lg:sticky lg:top-24 lg:h-[calc(100dvh-8rem)]"
        >
          <StoreMap
            stores={visible}
            selectedId={selected?.id ?? ""}
            onSelect={setSelectedId}
          />
          <div aria-live="polite">
            {selected && (
              <section
                aria-label={`Ringkasan ${selected.name}`}
                className="absolute inset-x-2 bottom-2 z-[1000] grid gap-3 rounded-card border border-border bg-card p-3 shadow-[0_8px_24px_rgb(24_24_27/0.1)] sm:right-auto sm:w-96"
              >
                <div className="flex items-start gap-3">
                  <CatalogPhoto
                    src={selected.photo}
                    icon="storefront"
                    className="size-14"
                    priority="eager"
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <h2 className="text-base leading-[22px] font-semibold wrap-break-word">
                      {selected.name}
                    </h2>
                    <p className="text-xs leading-[18px] text-muted-foreground">
                      {selected.pickup_address}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Tutup ringkasan"
                    onClick={() => setSelectedId("")}
                  >
                    <Icon name="close" />
                  </Button>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <StoreStatus store={selected} />
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {selected.hours_label}
                    </span>
                  </div>
                  <Link
                    href={`/toko/${selected.slug}`}
                    className={buttonVariants({ variant: "map" })}
                  >
                    Lihat toko
                  </Link>
                </div>
              </section>
            )}
          </div>
        </div>
        <section aria-labelledby="daftar-toko-peta" className="grid gap-3">
          <h2
            id="daftar-toko-peta"
            role="status"
            className="text-lg font-bold tracking-tight"
          >
            {visible.length} toko
          </h2>
          <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-1">
            {visible.map((store) => (
              <li key={store.id} className="min-w-0">
                <button
                  type="button"
                  aria-pressed={store.id === selected?.id}
                  onClick={() => selectFromList(store)}
                  className={cn(
                    "flex h-full w-full items-start gap-3 rounded-card border border-border bg-card p-3 text-left transition-colors hover:border-input hover:bg-muted active:bg-border",
                    store.id === selected?.id &&
                      "border-map bg-accent hover:border-map hover:bg-accent",
                  )}
                >
                  <CatalogPhoto
                    src={store.photo}
                    icon="storefront"
                    className="size-14"
                  />
                  <span className="grid min-w-0 flex-1 gap-1 text-xs leading-[18px] text-muted-foreground">
                    <span className="text-base leading-[22px] font-semibold wrap-break-word text-foreground">
                      {store.name}
                    </span>
                    <span>{categories[store.category]}</span>
                    <span className="wrap-break-word">
                      {store.pickup_address}
                    </span>
                    {!hasMapPoint(store) && (
                      <span className="font-semibold text-foreground">
                        Titik peta belum tersedia
                      </span>
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
