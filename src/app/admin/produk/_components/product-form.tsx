import { AdminPage } from "../../_components/admin-page";

export function ProductForm({ productId }: { productId?: string }) {
  return (
    <AdminPage
      title={productId ? "Edit produk" : "Tambah produk"}
      description={
        productId
          ? `Form edit produk “${productId}” masih disiapkan.`
          : "Form tambah produk masih disiapkan."
      }
    />
  );
}
