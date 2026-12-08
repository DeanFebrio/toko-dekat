import type { Metadata } from "next";
import { AdminPage } from "../_components/admin-page";

export const metadata: Metadata = { title: "Antrean pesanan" };

export default function OrdersPage() {
  return (
    <AdminPage
      title="Antrean pesanan"
      description="Akses toko terverifikasi. Penyimpanan pesanan masih disiapkan."
    />
  );
}
