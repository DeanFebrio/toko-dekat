import "server-only";
import type { Order } from "./queue";

export const queueFixture: Order[] = [
  {
    code: "TD-1024",
    time: "14.12",
    items: 2,
    total: 30000,
    status: "Siap diambil",
  },
  {
    code: "TD-1025",
    time: "14.18",
    items: 3,
    total: 52000,
    status: "Sedang disiapkan",
  },
  {
    code: "TD-1026",
    time: "14.22",
    items: 1,
    total: 25000,
    status: "Perlu disiapkan",
  },
  {
    code: "TD-1023",
    time: "13.50",
    items: 2,
    total: 15000,
    status: "Siap diambil",
  },
  { code: "TD-1022", time: "13.25", items: 4, total: 68000, status: "Selesai" },
];
