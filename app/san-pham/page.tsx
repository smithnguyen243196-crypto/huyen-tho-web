import type { Metadata } from "next";
import { getPublicProducts } from "@/lib/notion/queries";
import ProductBrowser from "@/components/ProductBrowser";
import { toCard } from "@/lib/card";
import PageHero from "@/components/PageHero";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Sản phẩm",
  description: "Thuốc bảo vệ thực vật và phân bón Huyên Thọ phân phối, xếp theo công dụng: trừ ốc, cỏ, sâu rầy, bệnh, dưỡng, phân bón.",
};

export default async function SanPhamPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; loai?: string }>;
}) {
  const { q, loai } = await searchParams;
  // Không gửi giá xuống trình duyệt: giá chỉ xem trong khu nội bộ.
  const products = (await getPublicProducts()).map(toCard);

  return (
    <main className="flex-1 bg-[#f6f5f1]">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <PageHero title="Sản phẩm theo công dụng">
          Sản phẩm từ nhiều công ty, xếp theo công dụng: trừ ốc, cỏ, sâu rầy, bệnh, dưỡng cây và phân
          bón. Chọn nhóm hoặc tìm theo tên để xem nhanh.
        </PageHero>
        <ProductBrowser products={products} initialQuery={q ?? ""} initialCategory={loai ?? ""} defaultGroup="type" />
      </div>
    </main>
  );
}
