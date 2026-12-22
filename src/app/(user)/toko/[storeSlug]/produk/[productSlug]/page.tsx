import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { rupiah } from "@/components/shared/rupiah";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "../../../../_components/breadcrumb";
import {
  ProductGrid,
  ProductPhoto,
  StoreCard,
} from "../../../../_components/catalog-cards";
import {
  CatalogUnconnected,
  PreviewNotice,
} from "../../../../_components/catalog-states";
import { loadCatalog } from "../../../../_lib/load-catalog";

type Props = { params: Promise<{ storeSlug: string; productSlug: string }> };

async function findProduct(params: Props["params"]) {
  const { storeSlug, productSlug } = await params;
  const loaded = await loadCatalog();
  const product = loaded?.catalog.products.find(
    ({ slug, store }) => slug === productSlug && store.slug === storeSlug,
  );
  return { loaded, product };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { product } = await findProduct(params);
  return {
    title: product ? `${product.name}, ${product.store.name}` : "Produk",
  };
}

export default async function ProductPage({ params }: Props) {
  const { loaded, product } = await findProduct(params);
  if (!loaded) return <CatalogUnconnected />;
  if (!product) notFound();

  const { store } = product;
  const others = loaded.catalog.products.filter(
    ({ slug, store: { id } }) => id === store.id && slug !== product.slug,
  );
  return (
    <div className="grid min-w-0 gap-3">
      <Breadcrumb
        links={[
          { href: "/", label: "Jelajahi" },
          { href: `/toko/${store.slug}`, label: store.name },
        ]}
        current={product.name}
      />
      {loaded.isPreview && <PreviewNotice />}
      <article className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-[480px_minmax(0,1fr)]">
        <ProductPhoto
          product={product}
          alt={product.name}
          priority="high"
          className="rounded-card"
        />
        <div className="grid content-start gap-6">
          <div className="grid justify-items-start gap-2">
            <h1 className="text-xl leading-7 font-bold tracking-tight wrap-break-word md:text-2xl">
              {product.name}
            </h1>
            <p className="text-2xl font-bold tabular-nums">
              {rupiah(product.price_rupiah)}
            </p>
            <Badge
              className={
                product.is_available
                  ? "bg-success text-success-ink"
                  : "bg-warning text-warning-ink"
              }
            >
              {product.is_available ? "Tersedia" : "Habis"}
            </Badge>
          </div>
          {product.description && (
            <p className="max-w-prose text-sm leading-6 whitespace-pre-line">
              {product.description}
            </p>
          )}
          <section aria-labelledby="ambil-di" className="grid gap-3">
            <div>
              <h2 id="ambil-di" className="text-base font-semibold">
                Ambil di toko
              </h2>
              <p className="text-sm text-muted-foreground">
                {store.pickup_address}
              </p>
            </div>
            <StoreCard store={store} />
            <p className="text-xs text-muted-foreground">
              Pemesanan lewat TokoDekat masih disiapkan.
            </p>
          </section>
        </div>
      </article>
      {others.length > 0 && (
        <section aria-labelledby="produk-lain" className="mt-5 grid gap-3">
          <h2 id="produk-lain" className="text-lg font-bold tracking-tight">
            Produk lain dari {store.name}
          </h2>
          <ProductGrid products={others} showStore={false} />
        </section>
      )}
    </div>
  );
}
