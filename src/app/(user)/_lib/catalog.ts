export const categories = {
  kuliner: "Kuliner",
  warung: "Warung & Kebutuhan Harian",
  pakaian: "Pakaian",
} as const;

export type Category = keyof typeof categories;

export type Store = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  pickup_address: string;
  latitude: number | null;
  longitude: number | null;
  hours_label: string;
  accepts_orders: boolean;
  photo: string | null;
};

export type Product = {
  slug: string;
  name: string;
  description: string;
  price_rupiah: number;
  is_available: boolean;
  photo: string | null;
  store: Store;
};

export type Catalog = { stores: Store[]; products: Product[] };

export function hasMapPoint(
  store: Store,
): store is Store & { latitude: number; longitude: number } {
  return store.latitude !== null && store.longitude !== null;
}

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase("id");
}

/** Matches names containing every word of the query, in any order. */
export function searchCatalog(catalog: Catalog, query: string): Catalog {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const matches = ({ name }: { name: string }) => {
    const text = normalize(name);
    return words.length > 0 && words.every((word) => text.includes(word));
  };
  return {
    stores: catalog.stores.filter(matches),
    products: catalog.products.filter(matches),
  };
}
