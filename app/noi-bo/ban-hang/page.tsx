import Link from "next/link";
import type { Metadata } from "next";
import { ORDER_PAGES } from "@/lib/content/dat-mua";
import { BANG_GIA_MAC_DINH, sapXep } from "@/lib/ban-hang/gia";
import { coLuuNotion, getTatCaBangGia } from "@/lib/ban-hang/luu-tru";
import { coTelegram } from "@/lib/ban-hang/telegram";
import SuaBangGia, { NutThuTelegram } from "@/components/admin/SuaBangGia";

export const metadata: Metadata = { title: "Giá bán & quà tặng", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function BanHangAdminPage() {
  const all = await getTatCaBangGia();
  const notion = coLuuNotion();
  const tele = coTelegram();
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Giá bán & quà tặng trang quảng cáo</h1>
          <p className="text-sm text-stone-600">Mỗi mốc: mua từ bao nhiêu chai → giá mỗi chai → quà tặng → giảm thêm trên tổng đơn.</p>
        </div>
        <Link href="/noi-bo" className="text-sm text-stone-500 hover:text-brand-700">← Khu vực nội bộ</Link>
      </div>

      <div className="mb-6 grid gap-2 text-sm sm:grid-cols-2">
        <p className={`rounded-xl px-4 py-3 ${notion ? "bg-brand-50 text-brand-800" : "bg-amber-50 text-amber-800"}`}>
          {notion ? "✔ Lưu vào Notion: đã cài." : "⚠ Chưa kết nối được Notion (thiếu NOTION_TOKEN): trang đang dùng bảng giá mặc định và chưa lưu được."}
        </p>
        <div className={`flex items-center justify-between gap-2 rounded-xl px-4 py-3 ${tele ? "bg-brand-50 text-brand-800" : "bg-amber-50 text-amber-800"}`}>
          <span>{tele ? "✔ Báo đơn Telegram: đã cài." : "⚠ Chưa đặt TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID: đơn chưa báo về được."}</span>
          {tele && <NutThuTelegram />}
        </div>
      </div>

      <div className="space-y-8">
        {ORDER_PAGES.map((p) => {
          const bang = all.find((b) => b.slug === p.slug) ?? BANG_GIA_MAC_DINH.find((b) => b.slug === p.slug);
          const goc = sapXep(
            bang ?? { slug: p.slug, niemYet: 0, phiShip: 0, mienShip: false, mienShipTu: 1, mocNoiBat: 0, moc: [{ tu: 1, gia: 0, qua: "", giamThem: 0 }], ketQua: [], danhGia: [] }
          );
          // Ô nào chưa sửa thì điền sẵn nội dung đang hiện trên trang (theo nhãn) để quản lý sửa tiếp.
          const nd = goc.noiDung;
          const init = {
            ...goc,
            noiDung: {
              dungCho: nd?.dungCho.length ? nd.dungCho : p.crops,
              cachDung: nd?.cachDung.length ? nd.cachDung : p.cachDung,
              luuY: nd?.luuY.length ? nd.luuY : p.luuY ?? [],
            },
          };
          return (
            <section key={p.slug} className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-lg font-bold text-stone-900">{p.name} <span className="font-normal text-stone-500">({p.quyCach})</span></h2>
                <a href={`/mua/${p.slug}`} target="_blank" className="text-sm font-semibold text-brand-700 hover:underline">Xem trang /mua/{p.slug} ↗</a>
              </div>
              <SuaBangGia init={init} disabled={!notion} />
            </section>
          );
        })}
      </div>
    </main>
  );
}
