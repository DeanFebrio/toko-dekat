import type { Metadata } from "next";
import Link from "next/link";
import { z } from "zod";
import { Icon } from "@/components/shared/icon";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { OrderCard } from "./_components/order-card";
import { OrdersGate } from "./_components/orders-gate";
import { finishedStatuses } from "./_lib/orders";
import { readBuyerOrders } from "./_lib/read-orders";

export const metadata: Metadata = { title: "Pesanan saya" };

const tabs = {
  berjalan: "Berjalan",
  riwayat: "Riwayat",
} as const;
type Tab = keyof typeof tabs;

const orderFilters = z.object({
  tab: z.enum(["berjalan", "riwayat"]).catch("berjalan"),
});

function OrdersHeader() {
  return (
    <div className="space-y-1">
      <h1 className="text-xl leading-7 font-bold tracking-tight md:text-2xl">
        Pesanan saya
      </h1>
      <p className="text-sm text-muted-foreground">
        Pantau pesanan dan tunjukkan QR saat mengambil di toko.
      </p>
    </div>
  );
}

export default async function BuyerOrdersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { tab } = orderFilters.parse(await searchParams);
  const access = await readBuyerOrders();

  if (access.kind !== "ready") {
    return (
      <div className="grid min-w-0 gap-6">
        <OrdersHeader />
        <OrdersGate kind={access.kind} next="/pesanan" />
      </div>
    );
  }

  const orders = access.orders.toSorted((a, b) =>
    b.placed_at.localeCompare(a.placed_at),
  );
  const groups: Record<Tab, typeof orders> = {
    berjalan: orders.filter(
      (order) => !finishedStatuses.includes(order.status),
    ),
    riwayat: orders.filter((order) => finishedStatuses.includes(order.status)),
  };
  const shown = groups[tab];

  return (
    <div className="grid min-w-0 gap-6">
      <OrdersHeader />
      <div className="grid gap-3">
        {access.preview && (
          <p className="text-xs text-muted-foreground">
            Pratinjau lokal · Data contoh.
          </p>
        )}
        <nav aria-label="Kelompok pesanan" className="flex flex-wrap gap-2">
          {(Object.entries(tabs) as [Tab, string][]).map(([value, label]) => {
            const active = value === tab;
            return (
              <Link
                key={value}
                href={
                  value === "berjalan" ? "/pesanan" : `/pesanan?tab=${value}`
                }
                aria-current={active ? "page" : undefined}
                className={cn(
                  buttonVariants({ variant: "filter", size: "sm" }),
                  active &&
                    "border-map bg-accent text-accent-foreground hover:bg-accent",
                )}
              >
                {label} ({groups[value].length})
              </Link>
            );
          })}
        </nav>
      </div>
      <section aria-labelledby="daftar-pesanan" className="grid gap-3">
        <h2 id="daftar-pesanan" className="text-lg font-bold tracking-tight">
          {tab === "berjalan" ? "Pesanan berjalan" : "Riwayat pesanan"}
        </h2>
        {shown.length ? (
          <ul className="grid gap-3 md:grid-cols-2">
            {shown.map((order) => (
              <li key={order.code} className="min-w-0">
                <OrderCard order={order} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid justify-items-center gap-2 rounded-card border border-border bg-card p-6 text-center">
            <Icon
              name="receipt_long"
              className="text-[32px]! text-muted-foreground"
            />
            <p className="font-semibold">
              {tab === "berjalan"
                ? "Belum ada pesanan berjalan"
                : "Belum ada riwayat pesanan"}
            </p>
            <p className="text-xs text-muted-foreground">
              Pilih produk dari toko di sekitarmu, lalu ambil di toko.
            </p>
            <Link href="/" className={buttonVariants({ variant: "outline" })}>
              Jelajahi toko
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
