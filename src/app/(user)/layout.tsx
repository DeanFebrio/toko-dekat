import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/shared/icon";
import { SiteNav, type NavItem } from "@/components/shared/site-nav";

const items: NavItem[] = [
  { href: "/", label: "Jelajahi", icon: "explore" },
  { href: "/peta", label: "Peta", icon: "map", planned: true },
  { href: "/pesanan", label: "Pesanan", icon: "receipt_long", planned: true },
  {
    href: "/keranjang",
    label: "Keranjang",
    icon: "shopping_bag",
    planned: true,
  },
];

export default function BuyerLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-border bg-background">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 md:px-6 md:py-3">
          <Link
            href="/"
            className="flex min-h-11 items-center gap-2 text-lg font-bold tracking-tight"
          >
            <span className="grid size-8 place-items-center rounded-chip bg-primary text-primary-foreground">
              <Icon name="storefront" className="text-[18px]!" />
            </span>
            TokoDekat
          </Link>
          <div className="hidden md:block">
            <SiteNav items={items} />
          </div>
          <span className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-chip bg-accent px-3 text-xs font-semibold">
            <Icon name="location_on" className="text-[18px]! text-map" />{" "}
            Kemanggisan
          </span>
        </div>
      </header>
      <main
        id="konten"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl px-4 pt-4 pb-[calc(6rem+env(safe-area-inset-bottom))] md:px-6 md:pt-6 md:pb-12"
      >
        {children}
      </main>
      <footer className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-card px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden">
        <SiteNav items={items} />
      </footer>
    </>
  );
}
