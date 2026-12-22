export const orderStatuses = [
  "Menunggu pembayaran",
  "Dibayar",
  "Sedang disiapkan",
  "Siap diambil",
  "Selesai",
  "Dibatalkan",
] as const;
export type OrderStatus = (typeof orderStatuses)[number];

/** Values of `orders.status` in Supabase. */
export const statusLabels: Record<string, OrderStatus> = {
  menunggu_pembayaran: "Menunggu pembayaran",
  dibayar: "Dibayar",
  diproses: "Sedang disiapkan",
  siap_diambil: "Siap diambil",
  selesai: "Selesai",
  dibatalkan: "Dibatalkan",
};

export const orderSteps = orderStatuses.filter(
  (status) => status !== "Dibatalkan",
);

export const finishedStatuses: OrderStatus[] = ["Selesai", "Dibatalkan"];

export const statusColors: Record<OrderStatus, string> = {
  "Menunggu pembayaran": "bg-warning text-warning-ink",
  Dibayar: "bg-accent text-map",
  "Sedang disiapkan": "bg-accent text-map",
  "Siap diambil": "bg-success text-success-ink",
  Selesai: "bg-muted text-muted-foreground",
  Dibatalkan: "bg-error text-destructive",
};

export type OrderItem = {
  name: string;
  variant: string | null;
  quantity: number;
  price_rupiah: number;
};

/** Snapshot of the store and items as recorded at checkout. */
export type BuyerOrder = {
  code: string;
  placed_at: string;
  status: OrderStatus;
  total_rupiah: number;
  store: {
    /** Null when the store is no longer published. */
    slug: string | null;
    name: string;
    pickup_address: string;
    hours_label: string | null;
    photo: string | null;
  };
  items: OrderItem[];
  payment_expires_at: string | null;
  picked_up_at: string | null;
  cancel_reason: string | null;
};

export type OrderView = BuyerOrder & {
  item_count: number;
  placed_label: string;
  expires_label: string | null;
  picked_up_label: string | null;
};

const dateTime = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function wib(iso: string | null) {
  if (!iso) return null;
  const parts = Object.fromEntries(
    dateTime
      .formatToParts(new Date(iso))
      .map(({ type, value }) => [type, value]),
  );
  return `${parts.day} ${parts.month} ${parts.year}, ${parts.hour}.${parts.minute} WIB`;
}

/** Format on the server so client markup does not depend on browser ICU data. */
export function toOrderView(order: BuyerOrder): OrderView {
  return {
    ...order,
    item_count: order.items.reduce((sum, item) => sum + item.quantity, 0),
    placed_label: wib(order.placed_at) ?? "",
    expires_label: wib(order.payment_expires_at),
    picked_up_label: wib(order.picked_up_at),
  };
}
