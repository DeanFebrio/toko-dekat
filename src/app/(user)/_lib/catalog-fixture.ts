import "server-only";
import type { Catalog, Store } from "./catalog";

const warung: Store = {
  id: "warung",
  slug: "warung-sumber-rejeki",
  name: "Warung Sumber Rejeki",
  category: "warung",
  hours_label: "08.00–20.00",
  accepts_orders: true,
  photo: null,
};
const pakaian: Store = {
  id: "pakaian",
  slug: "toko-kain-sore",
  name: "Toko Kain Sore",
  category: "pakaian",
  hours_label: "10.00–19.00",
  accepts_orders: true,
  photo: null,
};
const kuliner: Store = {
  id: "kuliner",
  slug: "kedai-bakmi-kemanggisan",
  name: "Kedai Bakmi Kemanggisan",
  category: "kuliner",
  hours_label: "09.00–21.00",
  accepts_orders: true,
  photo: null,
};

export const catalogFixture: Catalog = {
  stores: [warung, pakaian, kuliner],
  products: [
    {
      slug: "nasi-ayam-sambal",
      name: "Nasi Ayam Sambal",
      price_rupiah: 25000,
      store: warung,
      is_available: true,
      photo: null,
    },
    {
      slug: "teh-botol",
      name: "Teh Botol",
      price_rupiah: 5000,
      store: warung,
      is_available: true,
      photo: null,
    },
    {
      slug: "kaus-katun",
      name: "Kaus Katun",
      price_rupiah: 79000,
      store: pakaian,
      is_available: true,
      photo: null,
    },
    {
      slug: "es-kopi-susu",
      name: "Es Kopi Susu",
      price_rupiah: 18000,
      store: kuliner,
      is_available: true,
      photo: null,
    },
  ],
};
