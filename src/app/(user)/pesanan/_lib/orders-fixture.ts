import "server-only";
import type { BuyerOrder } from "./orders";

const warung: BuyerOrder["store"] = {
  slug: "warung-sumber-rejeki",
  name: "Warung Sumber Rejeki",
  pickup_address: "Jl. Kemanggisan Raya No. 12, Palmerah",
  hours_label: "08.00–20.00",
  photo: "/pratinjau/warung.webp",
};
const pakaian: BuyerOrder["store"] = {
  slug: "toko-kain-sore",
  name: "Toko Kain Sore",
  pickup_address: "Jl. Kemanggisan Ilir III No. 7, Palmerah",
  hours_label: "10.00–19.00",
  photo: "/pratinjau/toko-kain.webp",
};
const kuliner: BuyerOrder["store"] = {
  slug: "kedai-bakmi-kemanggisan",
  name: "Kedai Bakmi Kemanggisan",
  pickup_address: "Jl. Kemanggisan Utama No. 3, Palmerah",
  hours_label: "09.00–21.00",
  photo: "/pratinjau/kedai.webp",
};

const none = {
  payment_expires_at: null,
  picked_up_at: null,
  cancel_reason: null,
};

const orders: Omit<BuyerOrder, "total_rupiah">[] = [
  {
    ...none,
    code: "TD-2045",
    placed_at: "2026-12-22T07:30:00Z",
    status: "Menunggu pembayaran",
    store: warung,
    items: [
      { name: "Teh Botol", variant: null, quantity: 2, price_rupiah: 5000 },
    ],
    payment_expires_at: "2026-12-22T07:45:00Z",
  },
  {
    ...none,
    code: "TD-2044",
    placed_at: "2026-12-22T07:18:00Z",
    status: "Sedang disiapkan",
    store: kuliner,
    items: [
      { name: "Es Kopi Susu", variant: null, quantity: 1, price_rupiah: 18000 },
    ],
  },
  {
    ...none,
    code: "TD-2043",
    placed_at: "2026-12-22T07:02:00Z",
    status: "Siap diambil",
    store: warung,
    items: [
      {
        name: "Nasi Ayam Sambal",
        variant: null,
        quantity: 1,
        price_rupiah: 25000,
      },
      { name: "Teh Botol", variant: null, quantity: 1, price_rupiah: 5000 },
    ],
  },
  {
    ...none,
    code: "TD-2038",
    placed_at: "2026-12-20T08:40:00Z",
    status: "Selesai",
    store: pakaian,
    items: [
      {
        name: "Kaus Katun",
        variant: "Hitam · L",
        quantity: 1,
        price_rupiah: 79000,
      },
    ],
    picked_up_at: "2026-12-20T09:05:00Z",
  },
  {
    ...none,
    code: "TD-2031",
    placed_at: "2026-12-18T11:10:00Z",
    status: "Dibatalkan",
    store: kuliner,
    items: [
      { name: "Es Kopi Susu", variant: null, quantity: 2, price_rupiah: 18000 },
    ],
    cancel_reason:
      "Pembayaran kedaluwarsa sebelum diselesaikan. Tidak ada dana yang ditarik.",
  },
];

export const ordersFixture: BuyerOrder[] = orders.map((order) => ({
  ...order,
  total_rupiah: order.items.reduce(
    (sum, item) => sum + item.quantity * item.price_rupiah,
    0,
  ),
}));
