import type { Metadata } from "next";
import { z } from "zod";
import { RoutePlaceholder } from "@/components/shared/route-placeholder";

export const metadata: Metadata = { title: "Hasil pencarian" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const q = z
    .string()
    .trim()
    .max(80)
    .catch("")
    .parse((await searchParams).q);
  return (
    <RoutePlaceholder
      title="Hasil pencarian"
      description={
        q
          ? `Hasil untuk “${q}” belum tersedia. Pencarian katalog masih disiapkan.`
          : "Pencarian katalog masih disiapkan."
      }
    />
  );
}
