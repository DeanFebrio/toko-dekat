import type { Metadata } from "next";
import { AdminPage } from "../_components/admin-page";

export const metadata: Metadata = { title: "Produk dan stok" };

export default function AdminProductsPage() {
  return <AdminPage title="Produk dan stok" />;
}
