import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { rupiah } from "@/components/shared/rupiah";
import { Badge } from "@/components/ui/badge";
import { statusColors, type OrderView } from "../_lib/orders";
import { StorePhoto } from "./store-photo";

export function OrderCard({ order }: { order: OrderView }) {
  return (
    <Link
      href={`/pesanan/${encodeURIComponent(order.code)}`}
      aria-label={`Pesanan ${order.code} dari ${order.store.name}, ${order.status}`}
      className="flex h-full items-center gap-3 rounded-card border border-border bg-card p-3 transition-colors hover:bg-muted active:bg-border"
    >
      <StorePhoto src={order.store.photo} />
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
          <h3 className="text-base leading-[22px] font-semibold wrap-break-word">
            {order.store.name}
          </h3>
          <Badge className={statusColors[order.status]}>{order.status}</Badge>
        </div>
        <p className="text-xs leading-[18px] text-muted-foreground tabular-nums">
          {order.code} · {order.placed_label}
        </p>
        <p className="text-sm tabular-nums">
          {order.item_count} item ·{" "}
          <span className="font-semibold">{rupiah(order.total_rupiah)}</span>
        </p>
      </div>
      <Icon name="chevron_right" className="text-muted-foreground" />
    </Link>
  );
}
