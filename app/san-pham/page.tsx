import type { Metadata } from "next";
import { getAllProducts } from "@/lib/notion/queries";
import ProductBrowser from "@/components/ProductBrowser";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Danh mục sản phẩm",
  description: "Danh mục thuốc bảo vệ thực vật Huyên Thọ phân phối, xếp theo công ty, loại thuốc và cây trồng.",
};

export default async function SanPhamPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  // Không gửi giá xuống trình duyệt: giá chỉ xem trong khu nội bộ.
  const products = (await getAllProducts()).map((p) => ({ ...p, price: null }));

  return (
    <main className="flex-1 bg-[#f6f5f1]">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <h1 className="mb-3 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">Danh mục sản phẩm</h1>
          <p className="text-stone-600">
            Thuốc bảo vệ thực vật Huyên Thọ phân phối từ nhiều công ty. Chọn loại thuốc, công ty hoặc
            cây trồng để tìm nhanh sản phẩm phù hợp.
          </p>
        </div>
        <ProductBrowser products={products} initialQuery={q ?? ""} />
      </div>
    </main>
  );
}
