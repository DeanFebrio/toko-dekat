import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/shared/route-placeholder";

export const metadata: Metadata = { title: "Detail produk" };

export default async function ProductPage({
  params,
}: {
  params: Promise<{ storeSlug: string; productSlug: string }>;
}) {
  const { storeSlug, productSlug } = await params;
  return (
    <RoutePlaceholder
      title="Detail produk"
      description={`Halaman produk “${productSlug}” masih disiapkan.`}
      backHref={`/toko/${encodeURIComponent(storeSlug)}`}
      backLabel="Kembali ke toko"
    />
  );
}
