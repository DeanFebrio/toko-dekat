import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/shared/route-placeholder";

export const metadata: Metadata = { title: "Detail pesanan" };

export default async function BuyerOrderPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  return (
    <RoutePlaceholder
      title="Detail pesanan"
      description={`Halaman detail untuk kode “${orderId}” masih disiapkan.`}
      backHref="/pesanan"
      backLabel="Kembali ke pesanan"
    />
  );
}
