import Link from "next/link";
import type { Metadata } from "next";
import { getAdminRows, getPublicProducts } from "@/lib/notion/queries";
import ProductTable from "@/components/admin/ProductTable";
import { DUNG_SHEET, SHEET_EDIT_URL, taiBangSanPham } from "@/lib/sheet/san-pham";
import { refreshAllProducts } from "./actions";

export const metadata: Metadata = { title: "Quản trị sản phẩm", robots: { index: false } };
export const dynamic = "force-dynamic";

/** Sản phẩm sửa trong bảng Google Sheets: trang này chỉ mở bảng, báo tình trạng và làm mới web. */
async function QuanTriSheet() {
  const [loi, sanPham] = await Promise.all([
    taiBangSanPham().then(() => null, (e: Error) => e.message),
    getPublicProducts(),
  ]);
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-2xl font-bold text-stone-900">Quản trị sản phẩm</h1>
        <Link href="/noi-bo" className="text-sm text-stone-500 hover:text-brand-700">← Khu vực nội bộ</Link>
      </div>
      <section className="space-y-4 rounded-2xl bg-white p-5 ring-1 ring-stone-200">
        <p className="text-stone-700">
          Sản phẩm trên web lấy từ bảng Google Sheets trong Drive. Sửa trên bảng, web tự đổi sau khoảng 10 phút, hoặc bấm
          &quot;Cập nhật web ngay&quot;.
        </p>
        <p className={`rounded-xl px-4 py-3 text-sm ${loi ? "bg-amber-50 text-amber-800" : "bg-brand-50 text-brand-800"}`}>
          {loi
            ? `⚠ Chưa đọc được bảng, web đang dùng bản đã lưu. ${loi}`
            : `✔ Đọc được bảng. Web đang hiện ${sanPham.length} sản phẩm.`}
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={SHEET_EDIT_URL} target="_blank" rel="noreferrer" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
            Mở bảng sản phẩm ↗
          </a>
          <form action={refreshAllProducts}>
            <button className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-brand-700 ring-1 ring-brand-300 hover:bg-brand-50">
              ↻ Cập nhật web ngay
            </button>
          </form>
        </div>
        <p className="text-sm text-stone-500">Đừng ghi giá hay thông tin nội bộ vào bảng: ai có link bảng đều xem được.</p>
      </section>
    </main>
  );
}

export default async function QuanTriPage() {
  if (DUNG_SHEET) return <QuanTriSheet />;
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
