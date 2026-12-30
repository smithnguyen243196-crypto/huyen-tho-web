import type { SheetProduct } from "./sheet/san-pham";
import data from "./ban-luu-san-pham.json";

/**
 * Bản lưu sản phẩm công khai (không có giá), chỉ dùng khi không đọc được bảng Google Sheets (hoặc Notion).
 * Lấy từ bản web ngày 15/12/2026, bổ sung 50 bài viết đầy đủ ngày 30/12/2026; chỗ nào thiếu liều dùng đã có câu nhắc xem nhãn.
 */
export function banLuuSanPham(): SheetProduct[] {
  return data as SheetProduct[];
}

export function banLuuChiTiet(id: string): SheetProduct | null {
  return banLuuSanPham().find((x) => x.id === id) ?? null;
}
