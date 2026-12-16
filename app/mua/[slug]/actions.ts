"use server";

import { headers } from "next/headers";
import { getOrderPage } from "@/lib/content/dat-mua";
import { getBangGia } from "@/lib/ban-hang/luu-tru";
import { dong, ngayGiaoDuKien, tinhGia } from "@/lib/ban-hang/gia";
import { escapeHtml, guiTelegram } from "@/lib/ban-hang/telegram";

export type KetQuaDatHang = { ok: true; maDon: string } | { ok: false; loi: string } | null;

function maDonMoi(): string {
  const d = new Date(Date.now() + 7 * 3600 * 1000); // giờ Việt Nam
  const p = (n: number) => String(n).padStart(2, "0");
  const rand = Math.random().toString(36).slice(2, 5).toUpperCase();
  return `HT${p(d.getUTCDate())}${p(d.getUTCMonth() + 1)}-${p(d.getUTCHours())}${p(d.getUTCMinutes())}${rand}`;
}

/** Khách bấm "Đặt hàng": tính lại giá trên máy chủ rồi báo về Telegram. */
export async function datHang(_prev: KetQuaDatHang, form: FormData): Promise<KetQuaDatHang> {
  // Ô bẫy: người thật không thấy ô này, máy spam thì hay điền.
  if (String(form.get("website") ?? "")) return { ok: true, maDon: "HT" };

  const slug = String(form.get("slug") ?? "");
  const page = getOrderPage(slug);
  const bang = await getBangGia(slug);
  if (!page || !bang) return { ok: false, loi: "Không tìm thấy sản phẩm." };

  const ten = String(form.get("ten") ?? "").trim().slice(0, 80);
  const sdt = String(form.get("sdt") ?? "").replace(/[^\d+]/g, "");
  const diaChi = String(form.get("diaChi") ?? "").trim().slice(0, 200);
  const ghiChu = String(form.get("ghiChu") ?? "").trim().slice(0, 300);
  const soChai = Math.min(9999, Math.max(1, parseInt(String(form.get("soChai") ?? "1"), 10) || 1));

  if (!ten) return { ok: false, loi: "Bà con ghi giúp tên để Huyên Thọ gọi lại." };
  if (!/^(\+?84|0)\d{9}$/.test(sdt)) return { ok: false, loi: "Số điện thoại chưa đúng, bà con kiểm lại giúp (10 số)." };
  if (!diaChi) return { ok: false, loi: "Bà con ghi giúp xã/huyện/tỉnh để tính đường giao." };
  if (form.get("dongY") !== "on") return { ok: false, loi: "Bà con tích ô đồng ý để Huyên Thọ được dùng số điện thoại gọi xác nhận đơn." };

  const g = tinhGia(bang, soChai);
  const maDon = maDonMoi();
  const h = await headers();
  const nguon = String(form.get("nguon") ?? "").slice(0, 120);

  const dong1 = (label: string, v: string) => `<b>${label}:</b> ${escapeHtml(v)}`;
  const text = [
    `🛒 <b>ĐƠN MỚI ${maDon}</b>`,
    dong1("Sản phẩm", `${page.shortName} (${page.quyCach})`),
    dong1("Số lượng", `${g.soChai} chai × ${dong(g.donGia)}`),
    g.giamThem ? dong1("Giảm thêm", `-${dong(g.giamThem)}`) : "",
    dong1("Phí ship", g.phiShip ? dong(g.phiShip) : "Miễn phí"),
    dong1("Tổng", dong(g.tong)),
    dong1("Giao dự kiến", ngayGiaoDuKien()),
    g.moc.qua ? dong1("Quà tặng", g.moc.qua) : "",
    "",
    dong1("Khách", ten),
    dong1("SĐT", sdt),
    dong1("Địa chỉ", diaChi),
    ghiChu ? dong1("Ghi chú", ghiChu) : "",
    nguon ? dong1("Nguồn", nguon) : "",
    `<i>${escapeHtml(h.get("user-agent")?.includes("FBAN") || h.get("user-agent")?.includes("FB_IAB") ? "Mở từ app Facebook" : "Từ web huyentho.com")}</i>`,
  ]
    .filter((l) => l !== "")
    .join("\n");

  try {
    await guiTelegram(text);
  } catch (e) {
    console.error("Gửi đơn Telegram thất bại", maDon, e);
    return { ok: false, loi: "Hệ thống đang bận, đơn chưa gửi được. Bà con bấm Gọi hoặc Zalo bên dưới, Huyên Thọ chốt đơn liền." };
  }
  return { ok: true, maDon };
}
