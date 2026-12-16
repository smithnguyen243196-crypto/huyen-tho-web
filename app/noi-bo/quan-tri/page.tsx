import Link from "next/link";
import type { Metadata } from "next";
import { getAdminRows } from "@/lib/notion/queries";
import ProductTable from "@/components/admin/ProductTable";

export const metadata: Metadata = { title: "Quản trị sản phẩm", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function QuanTriPage() {
  const rows = await getAdminRows();
  const noImage = rows.filter((r) => !r.image).length;
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Quản trị sản phẩm</h1>
          <p className="text-sm text-stone-600">
            {rows.length} sản phẩm, {noImage} sản phẩm chưa có ảnh (chưa hiện trên web). Bấm vào sản phẩm để thêm ảnh
            hoặc sửa nội dung; dữ liệu lưu thẳng vào Notion &quot;5. Sản Phẩm&quot;.
          </p>
        </div>
        <Link href="/noi-bo" className="text-sm text-stone-500 hover:text-brand-700">← Khu vực nội bộ</Link>
      </div>
      <ProductTable rows={rows} />
    </main>
  );
}
