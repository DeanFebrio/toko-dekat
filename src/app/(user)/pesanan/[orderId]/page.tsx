import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/shared/icon";
import { rupiah } from "@/components/shared/rupiah";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { OrdersGate } from "../_components/orders-gate";
import { StorePhoto } from "../_components/store-photo";
import { orderSteps, statusColors, type OrderView } from "../_lib/orders";
import { readBuyerOrders } from "../_lib/read-orders";

export const metadata: Metadata = { title: "Detail pesanan" };

function StatusPanel({ order }: { order: OrderView }) {
  switch (order.status) {
    case "Menunggu pembayaran":
      return (
        <section
          aria-label="Langkah berikutnya"
          className="grid justify-items-start gap-3 rounded-card bg-warning p-4 text-warning-ink"
        >
          <div className="space-y-1">
            <h2 className="font-semibold">Selesaikan pembayaran</h2>
            <p className="text-sm">
              Bayar {rupiah(order.total_rupiah)} dengan QRIS sebelum{" "}
              <span className="font-semibold tabular-nums">
                {order.expires_label}
              </span>
              . Toko mulai menyiapkan pesanan setelah pembayaran terverifikasi.
            </p>
          </div>
          <Link
            href={`/pesanan/${encodeURIComponent(order.code)}/bayar`}
            className={buttonVariants({ size: "lg" })}
          >
            Bayar dengan QRIS
          </Link>
        </section>
      );
    case "Dibayar":
    case "Sedang disiapkan":
      return (
        <section
          aria-label="Langkah berikutnya"
          className="space-y-1 rounded-card bg-accent p-4"
        >
          <h2 className="font-semibold">
            {order.status === "Dibayar"
              ? "Pembayaran diterima"
              : "Toko sedang menyiapkan pesanan"}
          </h2>
          <p className="text-sm text-muted-foreground">
            QR pengambilan muncul di halaman ini saat pesanan siap diambil.
          </p>
        </section>
      );
    case "Siap diambil":
      return (
        <section
          aria-labelledby="qr-pengambilan"
          className="grid gap-3 rounded-card border border-border bg-card p-4"
        >
          <div className="space-y-1">
            <Badge className="bg-success text-success-ink">Siap diambil</Badge>
            <h2 id="qr-pengambilan" className="font-semibold">
              QR pengambilan
            </h2>
            <p className="text-sm text-muted-foreground">
              Datang ke {order.store.name} dan tunjukkan QR ini ke petugas. QR
              hanya berlaku sekali.
            </p>
          </div>
          <div
            role="img"
            aria-label={`QR pengambilan untuk ${order.code}`}
            className="grid justify-items-center gap-2 rounded-control border border-border bg-background p-6"
          >
            <Icon name="qr_code_scanner" className="text-[96px]! text-map" />
            <span className="text-sm font-semibold tabular-nums">
              {order.code}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Pratinjau · QR asli tampil setelah penyimpanan pesanan terhubung.
          </p>
        </section>
      );
    case "Selesai":
      return (
        <section
          aria-label="Bukti pengambilan"
          className="space-y-1 rounded-card bg-success p-4 text-success-ink"
        >
          <h2 className="font-semibold">Pesanan sudah diambil</h2>
          <p className="text-sm tabular-nums">
            QR divalidasi pada {order.picked_up_label}.
          </p>
        </section>
      );
    case "Dibatalkan":
      return (
        <section
          aria-label="Alasan pembatalan"
          className="space-y-1 rounded-card bg-error p-4 text-destructive"
        >
          <h2 className="font-semibold">Pesanan dibatalkan</h2>
          <p className="text-sm">{order.cancel_reason}</p>
        </section>
      );
  }
}

function Progress({ order }: { order: OrderView }) {
  const current = orderSteps.indexOf(
    order.status as (typeof orderSteps)[number],
  );
  return (
    <section
      aria-labelledby="progres-pesanan"
      className="grid gap-3 rounded-card border border-border bg-card p-4"
    >
      <h2 id="progres-pesanan" className="font-semibold">
        Progres pesanan
      </h2>
      <ol className="grid gap-2 sm:grid-cols-5">
        {orderSteps.map((step, index) => {
          const done = index < current;
          const active = index === current;
          return (
            <li
              key={step}
              aria-current={active ? "step" : undefined}
              className={cn(
                "flex items-center gap-2 rounded-chip border px-3 py-2 text-xs font-semibold sm:flex-col sm:items-start sm:gap-1",
                active
                  ? "border-map bg-accent text-map"
                  : done
                    ? "border-border bg-background text-foreground"
                    : "border-border bg-card text-muted-foreground",
              )}
            >
              <span className="tabular-nums">{index + 1}</span>
              <span>{step}</span>
              <span className="sr-only">
                {done ? "(selesai)" : active ? "(saat ini)" : "(berikutnya)"}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default async function BuyerOrderPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  if (!/^TD-\d{1,12}$/.test(orderId)) notFound();

  const access = await readBuyerOrders(orderId);
  if (access.kind !== "ready")
    return (
      <div className="grid min-w-0 gap-6">
        <h1 className="text-xl leading-7 font-bold tracking-tight md:text-2xl">
          Detail pesanan
        </h1>
        <OrdersGate
          kind={access.kind}
          next={`/pesanan/${encodeURIComponent(orderId)}`}
        />
      </div>
    );

  const order = access.orders[0];
  if (!order) notFound();
  const subtotal = order.items.reduce(
    (sum, item) => sum + item.quantity * item.price_rupiah,
    0,
  );

  return (
    <div className="grid min-w-0 gap-6">
      <div className="grid gap-3">
        <Link
          href="/pesanan"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "justify-self-start",
          )}
        >
          Kembali ke pesanan
        </Link>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-xl leading-7 font-bold tracking-tight md:text-2xl">
              Pesanan {order.code}
            </h1>
            <p className="text-sm text-muted-foreground tabular-nums">
              Dibuat {order.placed_label}
            </p>
          </div>
          <Badge className={statusColors[order.status]}>{order.status}</Badge>
        </div>
        {access.preview && (
          <p className="text-xs text-muted-foreground">
            Pratinjau lokal · Data contoh.
          </p>
        )}
      </div>
      <div className="grid min-w-0 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-start">
        <div className="grid min-w-0 gap-6">
          <StatusPanel order={order} />
          {order.status !== "Dibatalkan" && <Progress order={order} />}
          <section
            aria-labelledby="rincian-barang"
            className="grid gap-3 rounded-card border border-border bg-card p-4"
          >
            <h2 id="rincian-barang" className="font-semibold">
              Rincian barang
            </h2>
            <ul className="divide-y divide-border">
              {order.items.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-semibold wrap-break-word">
                      {item.name}
                    </p>
                    {item.variant && (
                      <p className="text-xs text-muted-foreground">
                        {item.variant}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground tabular-nums">
                      {item.quantity} × {rupiah(item.price_rupiah)}
                    </p>
                  </div>
                  <span className="text-sm font-semibold whitespace-nowrap tabular-nums">
                    {rupiah(item.quantity * item.price_rupiah)}
                  </span>
                </li>
              ))}
            </ul>
            <dl className="grid grid-cols-[1fr_auto] gap-2 border-t border-border pt-3 text-sm tabular-nums">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd className="text-right">{rupiah(subtotal)}</dd>
              {order.total_rupiah !== subtotal && (
                <>
                  <dt className="text-muted-foreground">Biaya lain</dt>
                  <dd className="text-right">
                    {rupiah(order.total_rupiah - subtotal)}
                  </dd>
                </>
              )}
              <dt className="font-semibold">Total</dt>
              <dd className="text-right font-semibold">
                {rupiah(order.total_rupiah)}
              </dd>
            </dl>
          </section>
        </div>
        <section
          aria-labelledby="info-pengambilan"
          className="grid gap-3 rounded-card border border-border bg-card p-4"
        >
          <h2 id="info-pengambilan" className="font-semibold">
            Ambil di toko
          </h2>
          <div className="flex items-center gap-3">
            <StorePhoto src={order.store.photo} />
            <div className="min-w-0 space-y-1">
              <p className="text-base leading-[22px] font-semibold wrap-break-word">
                {order.store.name}
              </p>
              {order.store.hours_label && (
                <p className="text-xs text-muted-foreground tabular-nums">
                  Buka {order.store.hours_label}
                </p>
              )}
            </div>
          </div>
          <p className="flex items-start gap-2 text-sm">
            <Icon name="location_on" className="text-[20px]! text-map" />
            <span className="min-w-0 wrap-break-word">
              {order.store.pickup_address}
            </span>
          </p>
          {order.store.slug && (
            <Link
              href={`/toko/${order.store.slug}`}
              className={buttonVariants({ variant: "outline" })}
            >
              <Icon name="storefront" className="text-[20px]!" /> Lihat toko
            </Link>
          )}
        </section>
      </div>
    </div>
  );
}
