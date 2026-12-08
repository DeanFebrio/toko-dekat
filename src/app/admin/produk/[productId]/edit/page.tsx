import type { Metadata } from "next";
import { ProductForm } from "../../_components/product-form";

export const metadata: Metadata = { title: "Edit produk" };

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  return <ProductForm productId={productId} />;
}
