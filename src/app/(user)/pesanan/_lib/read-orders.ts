import "server-only";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { statusLabels, toOrderView, type OrderView } from "./orders";

export type OrdersAccess =
  | { kind: "setup" }
  | { kind: "sign-in" }
  | { kind: "ready"; orders: OrderView[]; preview: boolean };

const columns = `code,status,total_rupiah,created_at,payment_expires_at,picked_up_at,cancel_reason,store_name,pickup_address,
  store:stores(slug,hours_label,photo_path),
  items:order_items(name,variant,quantity,price_rupiah)`;

/**
 * Reads the signed-in buyer's orders. Row level security already limits rows
 * to the buyer and store staff; `buyer_id` keeps staff from seeing store orders here.
 */
export async function readBuyerOrders(code?: string): Promise<OrdersAccess> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    if (process.env.NODE_ENV !== "development") return { kind: "setup" };
    const { ordersFixture } = await import("./orders-fixture");
    return {
      kind: "ready",
      preview: true,
      orders: ordersFixture
        .filter((order) => !code || order.code === code)
        .map(toOrderView),
    };
  }

  const { data: auth, error: authError } = await supabase.auth.getUser();
  if (authError && authError.name !== "AuthSessionMissingError")
    throw new Error(`Gagal memeriksa sesi: ${authError.message}`);
  if (!auth.user) return { kind: "sign-in" };

  let query = supabase
    .from("orders")
    .select(columns)
    .eq("buyer_id", auth.user.id)
    .order("created_at", { ascending: false })
    .order("name", { referencedTable: "order_items" });
  if (code) query = query.eq("code", code).limit(1);
  const { data, error } = await query;
  if (error) throw new Error(`Gagal memuat pesanan: ${error.message}`);

  const paths = [
    ...new Set(data.flatMap(({ store }) => store?.photo_path ?? [])),
  ];
  const photos = new Map<string, string>();
  if (paths.length) {
    const { data: signed } = await supabase.storage
      .from("catalog")
      .createSignedUrls(paths, 1800);
    for (const photo of signed ?? []) {
      if (photo.path && photo.signedUrl && !photo.error)
        photos.set(photo.path, photo.signedUrl);
    }
  }

  return {
    kind: "ready",
    preview: false,
    orders: data.flatMap((order) => {
      const status = statusLabels[order.status];
      if (!status) return [];
      return [
        toOrderView({
          code: order.code,
          placed_at: order.created_at,
          status,
          total_rupiah: order.total_rupiah,
          store: {
            slug: order.store?.slug ?? null,
            name: order.store_name,
            pickup_address: order.pickup_address,
            hours_label: order.store?.hours_label ?? null,
            photo: order.store?.photo_path
              ? (photos.get(order.store.photo_path) ?? null)
              : null,
          },
          items: order.items,
          payment_expires_at: order.payment_expires_at,
          picked_up_at: order.picked_up_at,
          cancel_reason: order.cancel_reason,
        }),
      ];
    }),
  };
}
