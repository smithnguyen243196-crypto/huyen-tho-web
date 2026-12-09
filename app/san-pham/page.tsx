import { getAllProducts } from "@/lib/notion/queries";
import ProductBrowser from "@/components/ProductBrowser";

export const revalidate = 300;

export default async function SanPhamPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const products = await getAllProducts();

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-xl font-semibold text-stone-900">Danh sách sản phẩm</h1>
      <ProductBrowser products={products} initialQuery={q ?? ""} />
    </main>
  );
}
