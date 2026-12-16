import { unstable_cache } from "next/cache";
import { collectPaginatedAPI } from "@notionhq/client";
import type { BlockObjectResponse } from "@notionhq/client";
import { notion } from "@/lib/notion/client";
import { toRichText } from "@/lib/admin";
import { BANG_GIA_MAC_DINH, chuanHoa, type BangGia } from "./gia";

/**
 * Bảng giá + quà tặng lưu trong một trang Notion (biến NOTION_PAGE_BAN_HANG),
 * dạng một khối code JSON. Trang quản trị /noi-bo/ban-hang đọc và ghi khối này.
 * Chưa đặt biến thì dùng BANG_GIA_MAC_DINH (giá trong bot Telegram ngày 30/11).
 */
export const TAG_BANG_GIA = "bang-gia";
// Trang Notion "Giá bán & quà tặng trang quảng cáo" (trong WebHuyenTho — Database Kỹ Thuật BVTV).
const PAGE_ID = process.env.NOTION_PAGE_BAN_HANG || "43871898-ce7d-81af-8065-c39bb478bca5";

export function coLuuNotion(): boolean {
  return Boolean(PAGE_ID && process.env.NOTION_TOKEN);
}

async function timKhoiCode(): Promise<Extract<BlockObjectResponse, { type: "code" }> | null> {
  const blocks = await collectPaginatedAPI(notion.blocks.children.list, { block_id: PAGE_ID });
  for (const b of blocks) {
    if ("type" in b && b.type === "code") return b as Extract<BlockObjectResponse, { type: "code" }>;
  }
  return null;
}

async function docNotion(): Promise<BangGia[]> {
  if (!coLuuNotion()) return BANG_GIA_MAC_DINH;
  try {
    const block = await timKhoiCode();
    if (!block) return BANG_GIA_MAC_DINH;
    const text = block.code.rich_text.map((t) => t.plain_text).join("");
    const data = JSON.parse(text) as { bangGia?: unknown[] };
    const list = (data.bangGia ?? []).map(chuanHoa).filter((b): b is BangGia => Boolean(b));
    // Sản phẩm nào chưa có trong Notion thì lấy bảng mặc định.
    for (const d of BANG_GIA_MAC_DINH) if (!list.some((b) => b.slug === d.slug)) list.push(d);
    return list;
  } catch (e) {
    console.error("Không đọc được bảng giá trong Notion, dùng bảng mặc định", e);
    return BANG_GIA_MAC_DINH;
  }
}

export const getTatCaBangGia = unstable_cache(docNotion, ["bang-gia-v1"], { revalidate: 600, tags: [TAG_BANG_GIA] });

export async function getBangGia(slug: string): Promise<BangGia | null> {
  return (await getTatCaBangGia()).find((b) => b.slug === slug) ?? null;
}

/** Ghi đè toàn bộ bảng giá vào Notion. */
export async function luuBangGia(list: BangGia[]): Promise<void> {
  if (!coLuuNotion()) throw new Error("Chưa kết nối được Notion nên chưa lưu được.");
  const json = JSON.stringify({ capNhat: new Date().toISOString(), bangGia: list }, null, 2);
  const rich_text = toRichText(json);
  const block = await timKhoiCode();
  if (block) {
    await notion.blocks.update({ block_id: block.id, code: { rich_text, language: "json" } });
  } else {
    await notion.blocks.children.append({
      block_id: PAGE_ID,
      children: [{ object: "block", type: "code", code: { rich_text, language: "json" } }],
    });
  }
}

/** Tải một ảnh lên Notion và gắn vào cuối trang bán hàng; trả về id khối ảnh. */
export async function taiAnhLen(file: File): Promise<string> {
  if (!coLuuNotion()) throw new Error("Chưa kết nối được Notion nên chưa tải ảnh được.");
  const filename = file.name || "anh.jpg";
  const upload = await notion.fileUploads.create({ mode: "single_part", filename, content_type: file.type });
  await notion.fileUploads.send({ file_upload_id: upload.id, file: { filename, data: file } });
  const res = await notion.blocks.children.append({
    block_id: PAGE_ID,
    children: [{ object: "block", type: "image", image: { type: "file_upload", file_upload: { id: upload.id } } }],
  });
  const id = res.results[0]?.id;
  if (!id) throw new Error("Notion không trả về ảnh vừa tải.");
  return id;
}
