import { RoutePlaceholder } from "@/components/shared/route-placeholder";

export default function BuyerNotFound() {
  return (
    <RoutePlaceholder
      title="Toko atau produk tidak ditemukan"
      description="Alamatnya mungkin salah, atau penjual sudah tidak menampilkannya."
      backLabel="Lihat semua toko"
    />
  );
}
