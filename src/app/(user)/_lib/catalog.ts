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
  hours_label: string;
  accepts_orders: boolean;
  photo: string | null;
};

export type Product = {
  slug: string;
  name: string;
  price_rupiah: number;
  is_available: boolean;
  photo: string | null;
  store: Store;
};

export type Catalog = { stores: Store[]; products: Product[] };
