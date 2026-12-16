import Link from "next/link";
import type { Metadata } from "next";
import { ORDER_PAGES } from "@/lib/content/dat-mua";
import { BANG_GIA_MAC_DINH, sapXep, type BangGia } from "@/lib/ban-hang/gia";
import { noiCongDung } from "@/lib/ban-hang/trang";
import { getPublicProducts } from "@/lib/notion/queries";
import ThemTrangBan from "@/components/admin/ThemTrangBan";
import LinkFB from "@/components/admin/LinkFB";
import { coLuuNotion, getTatCaBangGia } from "@/lib/ban-hang/luu-tru";
import { coTelegram } from "@/lib/ban-hang/telegram";
import SuaBangGia, { NutThuTelegram } from "@/components/admin/SuaBangGia";

export const metadata: Metadata = { title: "Giá bán & quà tặng", robots: { index: false } };
export const dynamic = "force-dynamic";

// Tên miền khách mở được (vercel.app bị khoá đăng nhập). Đổi bằng biến LINK_TRANG_BAN nếu dùng tên miền khác.
const LINK_BASE = (process.env.LINK_TRANG_BAN || "https://sanpham.huyentho.com").replace(/\/$/, "");

export default async function BanHangAdminPage() {
  const all = await getTatCaBangGia();
  const notion = coLuuNotion();
  const tele = coTelegram();
  const sanPham = (await getPublicProducts().catch(() => []))
    .filter((p) => p.kiotCode)
    .map((p) => ({ id: p.id, name: p.name, quyCach: p.volumes[0] ?? "" }));
  // Sản phẩm có sẵn trong code + sản phẩm quản lý thêm (lưu Notion).
  const slugs = [...new Set([...ORDER_PAGES.map((p) => p.slug), ...all.map((b) => b.slug)])];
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
        <ThemTrangBan list={sanPham} disabled={!notion} />
        {slugs.map((slug) => {
          const p = ORDER_PAGES.find((x) => x.slug === slug);
          const bang: BangGia | undefined = all.find((b) => b.slug === slug) ?? BANG_GIA_MAC_DINH.find((b) => b.slug === slug);
          const goc = sapXep(
            bang ?? { slug, niemYet: 0, phiShip: 0, mienShip: false, mienShipTu: 1, mocNoiBat: 0, moc: [{ tu: 1, gia: 0, qua: "", giamThem: 0 }], ketQua: [], danhGia: [] }
          );
          // Ô nào chưa sửa thì điền sẵn nội dung đang hiện trên trang (theo nhãn) để quản lý sửa tiếp.
          const nd = goc.noiDung;
          const tr = goc.trang;
          const init: BangGia = {
            ...goc,
            noiDung: {
              dungCho: nd?.dungCho.length ? nd.dungCho : p?.crops ?? [],
              cachDung: nd?.cachDung.length ? nd.cachDung : p?.cachDung ?? [],
              luuY: nd?.luuY.length ? nd.luuY : p?.luuY ?? [],
            },
            trang: {
              notionId: tr?.notionId || p?.notionId || "",
              kiotCode: tr?.kiotCode || p?.kiotCode || "",
              ten: tr?.ten || p?.name || "",
              tenNgan: tr?.tenNgan || p?.shortName || "",
              moTa: tr?.moTa || p?.tagline || "",
              quyCach: tr?.quyCach || p?.quyCach || "",
              nhan: tr?.nhan.length ? tr.nhan : p?.badges ?? [],
              congDung: tr?.congDung.length ? tr.congDung : (p?.benefits ?? []).map(noiCongDung),
              video: tr ? tr.video : p?.video.url ?? "",
              videoNgang: tr ? tr.videoNgang : p?.video.khung === "ngang",
              soDangKy: tr?.soDangKy || p?.soDangKy || "",
              phanPhoi: tr?.phanPhoi || p?.phanPhoi || "",
              xuatXu: tr?.xuatXu || p?.xuatXu || "",
              an: tr?.an ?? false,
            },
          };
          const ten = init.trang?.ten || slug;
          return (
            <details key={slug} open={slugs.length === 1} className="group rounded-2xl bg-white ring-1 ring-stone-200">
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2 p-5">
                <h2 className="text-lg font-bold text-stone-900">
                  <span className="mr-1 inline-block transition group-open:rotate-90">▸</span> {ten}{" "}
                  <span className="font-normal text-stone-500">({init.trang?.quyCach})</span>
                  {init.trang?.an && <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">Tạm ẩn</span>}
                </h2>
                <a href={`/mua/${slug}`} target="_blank" className="text-sm font-semibold text-brand-700 hover:underline">Xem trang /mua/{slug} ↗</a>
              </summary>
              <div className="space-y-4 px-5 pb-5">
                <LinkFB base={LINK_BASE} slug={slug} />
                <SuaBangGia init={init} disabled={!notion} />
              </div>
            </details>
          );
        })}
      </div>
    </main>
  );
}
