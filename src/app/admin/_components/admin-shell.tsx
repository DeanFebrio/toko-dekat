import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/shared/icon";
import { SiteNav, type NavItem } from "@/components/shared/site-nav";
import { Badge } from "@/components/ui/badge";

const items: NavItem[] = [
  { href: "/admin/pesanan", label: "Pesanan", icon: "receipt_long" },
  {
    href: "/admin/produk",
    label: "Produk & Stok",
    icon: "inventory_2",
    planned: true,
  },
  {
    href: "/admin/profil-toko",
    label: "Profil Toko",
    icon: "storefront",
    planned: true,
  },
];

export function AdminShell({
  children,
  preview = false,
}: {
  children: ReactNode;
  preview?: boolean;
}) {
  const nav = preview
    ? [{ ...items[0], href: "/admin/pratinjau/pesanan" }, ...items.slice(1)]
    : items;

  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <aside className="flex shrink-0 flex-col justify-between gap-6 border-b border-border bg-card px-4 py-2 md:sticky md:top-0 md:h-dvh md:w-56 md:border-r md:border-b-0 md:py-4">
        <div className="space-y-2 md:space-y-6">
          <div className="flex items-center justify-between gap-3 md:block md:space-y-1 md:px-3 md:py-1">
            <Link
              href={nav[0].href}
              className="inline-flex min-h-11 items-center text-lg font-bold tracking-tight"
            >
              TokoDekat
            </Link>
            <p className="text-xs text-muted-foreground">Panel Penjual</p>
          </div>
          <SiteNav items={nav} admin />
        </div>
        {preview && (
          <div className="hidden rounded-control border border-border bg-background p-3 text-xs md:block">
            <p className="font-semibold">Jam operasional</p>
            <p className="mt-1 text-muted-foreground tabular-nums">
              Buka · 08.00–20.00 WIB
            </p>
          </div>
        )}
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-4 py-4 md:px-6">
          {preview ? (
            <>
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-base font-semibold">Warung Sumber Rejeki</p>
                <Badge className="bg-success text-success-ink">Buka</Badge>
              </div>
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <Icon name="location_on" className="text-[18px]!" /> Jl. Anggrek
                No. 12, Kemanggisan
              </p>
            </>
          ) : (
            <p className="text-base font-semibold">Area pengelola toko</p>
          )}
        </header>
        <main id="konten" tabIndex={-1} className="p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
