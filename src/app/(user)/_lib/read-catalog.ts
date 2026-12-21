import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseConfig } from "@/lib/supabase/config";
import type { Database } from "@/lib/supabase/database.types";
import { categories, type Catalog, type Category } from "./catalog";

export async function readCatalog(): Promise<Catalog | null> {
  const config = supabaseConfig();
  if (!config) return null;

  const supabase = createClient<Database>(config.url, config.key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: {
      fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }),
    },
  });
  const [stores, products] = await Promise.all([
    supabase
      .from("stores")
      .select(
        "id,slug,name,category,pickup_address,latitude,longitude,hours_label,accepts_orders,photo_path",
      )
      .eq("is_published", true)
      .order("name"),
    supabase
      .from("products")
      .select(
        "store_id,slug,name,description,price_rupiah,is_available,photo_path",
      )
      .eq("is_published", true)
      .order("name"),
  ]);
  if (stores.error)
    throw new Error(`Gagal memuat toko: ${stores.error.message}`);
  if (products.error)
    throw new Error(`Gagal memuat produk: ${products.error.message}`);

  const paths = [
    ...new Set(
      [...stores.data, ...products.data].flatMap(({ photo_path }) =>
        photo_path ? [photo_path] : [],
      ),
    ),
  ];
  const photos = new Map<string, string>();
  if (paths.length) {
    const { data } = await supabase.storage
      .from("catalog")
      .createSignedUrls(paths, 1800);
    for (const photo of data ?? []) {
      if (photo.path && photo.signedUrl && !photo.error)
        photos.set(photo.path, photo.signedUrl);
    }
  }

  const storeList = stores.data.flatMap(({ photo_path, category, ...store }) =>
    Object.hasOwn(categories, category)
      ? [
          {
            ...store,
            category: category as Category,
            photo: photo_path ? (photos.get(photo_path) ?? null) : null,
          },
        ]
      : [],
  );
  const byId = new Map(storeList.map((store) => [store.id, store]));
  return {
    stores: storeList,
    products: products.data.flatMap(({ store_id, photo_path, ...product }) => {
      const store = byId.get(store_id);
      return store
        ? [
            {
              ...product,
              store,
              photo: photo_path ? (photos.get(photo_path) ?? null) : null,
            },
          ]
        : [];
    }),
  };
}
