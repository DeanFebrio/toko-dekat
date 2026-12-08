import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/shared/route-placeholder";

export const metadata: Metadata = { title: "Pembayaran QRIS" };

export default async function PaymentPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  return (
    <RoutePlaceholder
      title="Pembayaran QRIS"
      description="Pembayaran melalui QRIS masih disiapkan."
      backHref={`/pesanan/${encodeURIComponent(orderId)}`}
      backLabel="Kembali ke detail pesanan"
    />
  );
}
