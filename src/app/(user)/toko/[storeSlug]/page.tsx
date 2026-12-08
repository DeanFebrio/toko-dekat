import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/shared/route-placeholder";

export const metadata: Metadata = { title: "Profil toko dan katalog" };

export default async function StorePage({
  params,
}: {
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;
  return (
    <RoutePlaceholder
      title="Profil toko dan katalog"
      description={`Profil toko “${storeSlug}” masih disiapkan.`}
    />
  );
}
