import { ORDER_PAGES, type OrderBenefit, type OrderPage } from "@/lib/content/dat-mua";
import { getTatCaBangGia } from "./luu-tru";
import type { BangGia, TrangSua } from "./gia";

/**
 * Trang bán /mua/<slug> = nội dung mặc định trong code (ORDER_PAGES, nếu có)
 * đè bởi phần quản lý sửa trong Notion (bangGia[].trang, bangGia[].noiDung).
 * Sản phẩm thêm mới trong quản trị chỉ có phần Notion.
 */

/** "🌱 Kích rễ mạnh: Siêu kích rễ..." → { icon, title, desc }. */
export function tachCongDung(dong: string): OrderBenefit {
  const m = dong.trim().match(/^([^\p{L}\p{N}\s]+)\s+(.*)$/u);
  const icon = m ? m[1] : "✅";
  const con = m ? m[2] : dong.trim();
  const i = con.indexOf(":");
  return i > 0 ? { icon, title: con.slice(0, i).trim(), desc: con.slice(i + 1).trim() } : { icon, title: con, desc: "" };
}

export function noiCongDung(b: OrderBenefit): string {
  return `${b.icon} ${b.title}${b.desc ? `: ${b.desc}` : ""}`;
}

const chon = <T,>(sua: T[] | undefined, goc: T[] | undefined): T[] => (sua && sua.length ? sua : goc ?? []);

/** Ghép nội dung trang từ mặc định + phần sửa. Trả null nếu thiếu tên/ảnh hoặc trang đang tạm ẩn. */
export function ghepTrang(bang: BangGia | null, goc: OrderPage | null): OrderPage | null {
  const t: Partial<TrangSua> = bang?.trang ?? {};
  if (t.an) return null;
  const slug = bang?.slug ?? goc?.slug;
  const name = t.ten || goc?.name || "";
  const kiotCode = t.kiotCode || goc?.kiotCode || "";
  if (!slug || !name || !kiotCode) return null;
  const videoUrl = t.video ?? goc?.video.url ?? "";
  return {
    slug,
    notionId: t.notionId || goc?.notionId || "",
    kiotCode,
    name,
    shortName: t.tenNgan || goc?.shortName || name,
    tagline: t.moTa || goc?.tagline || "",
    quyCach: t.quyCach || goc?.quyCach || "Chai",
    badges: chon(t.nhan, goc?.badges),
    video: {
      url: videoUrl,
      khung: t.video ? (t.videoNgang ? "ngang" : "doc") : goc?.video.khung ?? "doc",
      tieuDe: `Hiệu quả sau khi sử dụng ${t.tenNgan || goc?.shortName || name}`,
      moTa: "Bấm để xem video thực tế.",
    },
    benefits: t.congDung && t.congDung.length ? t.congDung.map(tachCongDung) : goc?.benefits ?? [],
    crops: chon(bang?.noiDung?.dungCho, goc?.crops),
    cachDung: chon(bang?.noiDung?.cachDung, goc?.cachDung),
    luuY: chon(bang?.noiDung?.luuY, goc?.luuY),
    soLuong: goc?.soLuong ?? [],
    donViChiuTrachNhiem: goc?.donViChiuTrachNhiem,
    soDangKy: t.soDangKy || goc?.soDangKy,
    phanPhoi: t.phanPhoi || goc?.phanPhoi,
    xuatXu: t.xuatXu || goc?.xuatXu,
    logo: t.logo ? `/anh-ban/${t.logo}` : goc?.logo,
  };
}

/** Trang bán + bảng giá của một slug (null nếu không có hoặc đang ẩn). */
export async function getTrangBan(slug: string): Promise<{ page: OrderPage; bang: BangGia } | null> {
  const bang = (await getTatCaBangGia()).find((b) => b.slug === slug) ?? null;
  const goc = ORDER_PAGES.find((p) => p.slug === slug) ?? null;
  if (!bang) return null;
  const page = ghepTrang(bang, goc);
  return page ? { page, bang } : null;
}
