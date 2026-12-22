import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { rupiah } from "@/components/shared/rupiah";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  categories,
  type Category,
  type Product,
  type Store,
} from "../_lib/catalog";

export const categoryIcon: Record<Category, string> = {
  kuliner: "restaurant",
  warung: "shopping_basket",
  pakaian: "checkroom",
};

export function CatalogPhoto({
  src,
  alt = "",
  icon,
  className,
  priority = "lazy",
}: {
  src: string | null;
  alt?: string;
  icon: string;
  className?: string;
  priority?: "lazy" | "eager" | "high";
}) {
  return (
    <div
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-control bg-muted text-muted-foreground",
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          loading={priority === "lazy" ? "lazy" : "eager"}
          fetchPriority={priority === "high" ? "high" : undefined}
          className="object-cover"
        />
      ) : (
        <Icon name={icon} className="text-[32px]!" />
      )}
    </div>
  );
}

export function ProductPhoto({
  product,
  ...props
}: { product: Product } & Pick<
  Parameters<typeof CatalogPhoto>[0],
  "alt" | "className" | "priority"
>) {
  return (
    <CatalogPhoto
      {...props}
      src={product.photo}
      icon={categoryIcon[product.store.category]}
      className={cn("aspect-4/3 w-full", props.className)}
    />
  );
}

export function StoreStatus({ store }: { store: Store }) {
  return (
    <Badge
      className={
        store.accepts_orders
          ? "bg-success text-success-ink"
          : "bg-muted text-muted-foreground"
      }
    >
      {store.accepts_orders ? "Terima pesanan" : "Pesanan tutup"}
    </Badge>
  );
}

export function StoreCard({ store }: { store: Store }) {
  return (
    <Link
      href={`/toko/${store.slug}`}
      className="flex h-full items-center gap-3 rounded-card border border-border bg-card p-3 transition-colors hover:border-input hover:bg-muted active:bg-border"
    >
      <CatalogPhoto src={store.photo} icon="storefront" className="size-16" />
      <div className="min-w-0 flex-1 space-y-1">
        <h3 className="text-base leading-[22px] font-semibold wrap-break-word">
          {store.name}
        </h3>
        <p className="text-xs leading-[18px] text-muted-foreground">
          {categories[store.category]}
        </p>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <StoreStatus store={store} />
          <p className="text-xs text-muted-foreground tabular-nums">
            {store.hours_label}
          </p>
        </div>
      </div>
      <Icon name="chevron_right" className="text-muted-foreground" />
    </Link>
  );
}

export function ProductCard({
  product,
  priority,
  showStore = true,
}: {
  product: Product;
  priority?: "lazy" | "eager" | "high";
  showStore?: boolean;
}) {
  return (
    <Link
      href={`/toko/${product.store.slug}/produk/${product.slug}`}
      className="flex h-full min-w-0 flex-col rounded-card border border-border bg-card p-2 transition-colors hover:border-input hover:bg-muted active:bg-border"
    >
      <ProductPhoto product={product} priority={priority} />
      <div className="flex flex-1 flex-col gap-1 px-1 pt-3 pb-1">
        <h3 className="text-sm font-semibold wrap-break-word">
          {product.name}
        </h3>
        {showStore && (
          <p className="text-xs leading-[18px] text-muted-foreground">
            {product.store.name}
          </p>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
          <span className="text-base font-bold tabular-nums">
            {rupiah(product.price_rupiah)}
          </span>
          {!product.is_available && (
            <Badge className="bg-warning text-warning-ink">Habis</Badge>
          )}
        </div>
      </div>
    </Link>
  );
}

export function ProductGrid({
  products,
  showStore,
  className,
}: {
  products: Product[];
  showStore?: boolean;
  className?: string;
}) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 lg:grid-cols-4", className)}>
      {products.map((product, index) => (
        <li key={`${product.store.id}/${product.slug}`} className="min-w-0">
          <ProductCard
            product={product}
            showStore={showStore}
            priority={index === 0 ? "high" : index < 4 ? "eager" : "lazy"}
          />
        </li>
      ))}
    </ul>
  );
}
