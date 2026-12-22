import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/shared/icon";
import { buttonVariants } from "@/components/ui/button";
import { Awning } from "../../_components/awning";
import { Breadcrumb } from "../../_components/breadcrumb";
import {
  CatalogPhoto,
  ProductGrid,
  StoreStatus,
} from "../../_components/catalog-cards";
import {
  CatalogUnconnected,
  PreviewNotice,
} from "../../_components/catalog-states";
import { categories, hasMapPoint } from "../../_lib/catalog";
import { loadCatalog } from "../../_lib/load-catalog";

type Props = { params: Promise<{ storeSlug: string }> };

async function findStore(params: Props["params"]) {
  const { storeSlug } = await params;
  const loaded = await loadCatalog();
  const store = loaded?.catalog.stores.find(({ slug }) => slug === storeSlug);
  return { loaded, store };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { store } = await findStore(params);
  return { title: store?.name ?? "Toko" };
}

export default async function StorePage({ params }: Props) {
  const { loaded, store } = await findStore(params);
  if (!loaded) return <CatalogUnconnected />;
  if (!store) notFound();

  const products = loaded.catalog.products.filter(
    (product) => product.store.id === store.id,
  );
  return (
    <div className="grid min-w-0 gap-3">
      <Breadcrumb
        links={[{ href: "/", label: "Jelajahi" }]}
        current={store.name}
      />
      {loaded.isPreview && <PreviewNotice />}
      <div className="grid min-w-0 gap-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-start">
        <section
          aria-labelledby="nama-toko"
          className="overflow-hidden rounded-panel border border-border bg-card lg:sticky lg:top-24"
        >
          <div className="bg-accent">
            <Awning />
            <div className="flex items-center gap-4 p-4">
              <CatalogPhoto
                src={store.photo}
                icon="storefront"
                className="size-20"
                priority="eager"
              />
              <div className="min-w-0 space-y-1">
                <h1
                  id="nama-toko"
                  className="text-xl leading-7 font-bold tracking-tight wrap-break-word"
                >
                  {store.name}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {categories[store.category]}
                </p>
              </div>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-4 p-4 text-sm sm:grid-cols-3 lg:grid-cols-1">
            <div className="space-y-1">
              <dt className="text-xs text-muted-foreground">Status</dt>
              <dd>
                <StoreStatus store={store} />
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-xs text-muted-foreground">Jam buka</dt>
              <dd className="font-semibold tabular-nums">
                {store.hours_label} WIB
              </dd>
            </div>
            <div className="col-span-2 space-y-1 sm:col-span-1">
              <dt className="text-xs text-muted-foreground">
                Alamat pengambilan
              </dt>
              <dd className="font-semibold wrap-break-word">
                {store.pickup_address}
              </dd>
            </div>
          </dl>
          {hasMapPoint(store) && (
            <div className="px-4 pb-4">
              <Link
                href={`/peta?toko=${store.slug}`}
                className={buttonVariants({ variant: "outline" })}
              >
                <Icon name="map" className="text-[20px]!" /> Lihat di peta
              </Link>
            </div>
          )}
          {!store.accepts_orders && (
            <p className="border-t border-border p-4 text-sm text-muted-foreground">
              Toko sedang tidak menerima pesanan. Katalog tetap bisa dilihat.
            </p>
          )}
        </section>
        <section aria-labelledby="katalog-toko" className="grid gap-3">
          <h2 id="katalog-toko" className="text-lg font-bold tracking-tight">
            Katalog
          </h2>
          {products.length ? (
            <ProductGrid
              products={products}
              showStore={false}
              className="md:grid-cols-3 lg:grid-cols-3"
            />
          ) : (
            <p className="rounded-card border border-border bg-card p-4 text-sm text-muted-foreground">
              Toko ini belum menampilkan produk.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
