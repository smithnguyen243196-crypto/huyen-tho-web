import type { Product } from "./notion/types";
import data from "./ban-luu-san-pham.json";

/**
 * Bản lưu danh sách sản phẩm công khai (không có giá), chỉ dùng khi không đọc được Notion.
 * Lấy từ bản web ngày 15/12/2026.
 */
export function banLuuSanPham(): Product[] {
  return data as Product[];
}

/** Các đoạn chữ dài trong bản lưu bị cắt ở 200 ký tự. */
const DO_DAI_CAT = 200;

/** Một sản phẩm cho trang chi tiết: liều dùng bị cắt thì bỏ câu dở dang và nhắc xem nhãn, tránh hiểu sai liều. */
export function banLuuChiTiet(id: string): Product | null {
  const p = banLuuSanPham().find((x) => x.id === id);
  if (!p) return null;
  let { usage, shortDesc } = p;
  if (usage.length >= DO_DAI_CAT) {
    const end = Math.max(usage.lastIndexOf(". "), usage.lastIndexOf("\n"));
    usage = `${end > 0 ? usage.slice(0, end + 1).trim() + "\n" : ""}Xem đầy đủ liều dùng trên nhãn sản phẩm hoặc gọi Huyên Thọ để được hướng dẫn.`;
  }
  if (shortDesc.length >= DO_DAI_CAT) shortDesc = `${shortDesc.slice(0, shortDesc.lastIndexOf(" ")).trim()}…`;
  return { ...p, usage, shortDesc };
}
