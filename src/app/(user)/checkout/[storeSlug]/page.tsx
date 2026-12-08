import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/shared/route-placeholder";

export const metadata: Metadata = { title: "Checkout" };

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;
  return (
    <RoutePlaceholder
      title="Checkout"
      description={`Checkout untuk toko “${storeSlug}” masih disiapkan.`}
      backHref="/keranjang"
      backLabel="Kembali ke keranjang"
    />
  );
}
