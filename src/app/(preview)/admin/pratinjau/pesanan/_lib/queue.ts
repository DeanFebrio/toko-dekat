import { z } from "zod";

export const orderStatuses = [
  "Perlu disiapkan",
  "Sedang disiapkan",
  "Siap diambil",
  "Selesai",
] as const;
export type OrderStatus = (typeof orderStatuses)[number];

export const orderSearch = z.string().trim().max(40).catch("");
export const queueFilters = z.object({
  q: orderSearch,
  status: z.enum(orderStatuses).optional().catch(undefined),
});

export type Order = {
  code: string;
  time: string;
  items: number;
  total: number;
  status: OrderStatus;
};
