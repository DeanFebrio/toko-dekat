import type { Metadata } from "next";
import { AdminPage } from "../../_components/admin-page";

export const metadata: Metadata = { title: "Detail pesanan toko" };

export default async function AdminOrderPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  return (
    <AdminPage
      title="Detail pesanan toko"
      description={`Halaman detail untuk kode “${orderId}” masih disiapkan.`}
    />
  );
}
