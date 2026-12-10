import { cookies } from "next/headers";
import type { PageObjectResponse } from "@notionhq/client";
import { NOIBO_COOKIE, expectedSessionValue } from "@/lib/auth";

/** Server Action nào sửa dữ liệu cũng phải gọi hàm này trước. */
export async function requireStaff() {
  const store = await cookies();
  if (store.get(NOIBO_COOKIE)?.value !== (await expectedSessionValue())) {
    throw new Error("Chưa đăng nhập khu vực nội bộ.");
  }
}

/** Các cột chữ cho phép sửa trên trang quản trị (tên cột Notion → nhãn hiển thị). */
export const TEXT_FIELDS: { key: string; label: string; rows: number; hint?: string }[] = [
  { key: "Tên thương phẩm và dạng thuốc", label: "Tên thương phẩm", rows: 1, hint: "Tên hiện trên web, vd: FOLICUR 430SC" },
  { key: "Mô tả nhanh sản phẩm", label: "Mô tả nhanh", rows: 4 },
  { key: "Điểm mạnh kỹ thuật", label: "Công dụng nổi bật", rows: 6, hint: "Mỗi ý một dòng" },
  { key: "Hoạt chất và hàm lượng", label: "Hoạt chất / hàm lượng", rows: 2 },
  { key: "Phạm vi và phương pháp sử dụng", label: "Liều dùng theo nhãn", rows: 6, hint: "Mỗi cây/bệnh một dòng, vd: lúa/đạo ôn: 0.2 lít/ha" },
  { key: "Lưu ý kỹ thuật", label: "Lưu ý khi sử dụng", rows: 4 },
  { key: "Nhà sản xuất", label: "Nhà sản xuất", rows: 1 },
  { key: "Nước sản xuất", label: "Xuất xứ", rows: 1 },
  { key: "Số đăng ký", label: "Số đăng ký", rows: 1 },
];

export const SELECT_FIELDS = ["Thương hiệu", "Quy cách", "Mã CODE"] as const;
export const CATEGORY_FIELD = "Phân Loại";
export const IMAGE_FIELD = "Hình ảnh";

export type AdminImage = { name: string; url: string; kind: "file" | "external" };

export function imagesOf(page: PageObjectResponse): AdminImage[] {
  const prop = page.properties[IMAGE_FIELD];
  if (!prop || prop.type !== "files") return [];
  return prop.files.map((f) =>
    f.type === "file"
      ? { name: f.name, url: f.file.url, kind: "file" as const }
      : { name: f.name, url: f.external.url, kind: "external" as const }
  );
}

/** Notion giới hạn 2000 ký tự cho mỗi đoạn rich_text, nên chia nhỏ. */
export function toRichText(value: string) {
  const chunks: { type: "text"; text: { content: string } }[] = [];
  for (let i = 0; i < value.length; i += 1900) {
    chunks.push({ type: "text", text: { content: value.slice(i, i + 1900) } });
  }
  return chunks;
}
