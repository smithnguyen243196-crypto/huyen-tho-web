"use server";

import { revalidatePath, updateTag } from "next/cache";
import type { PageObjectResponse, UpdatePageParameters } from "@notionhq/client";
import { notion } from "@/lib/notion/client";
import { TAG_PRODUCTS, productTag } from "@/lib/notion/queries";
import { quenBangDaTai } from "@/lib/sheet/san-pham";
import {
  CATEGORY_FIELD,
  IMAGE_FIELD,
  SELECT_FIELDS,
  TEXT_FIELDS,
  imagesOf,
  requireStaff,
  toRichText,
} from "@/lib/admin";

export type ActionState = { ok: boolean; message: string } | null;

type Props = NonNullable<UpdatePageParameters["properties"]>;

/** Sau khi lưu: xoá bộ nhớ đệm của sản phẩm này và danh sách, để web hiện ngay nội dung mới. */
function refresh(id: string) {
  updateTag(productTag(id));
  updateTag(TAG_PRODUCTS);
  revalidatePath(`/san-pham/${id}`);
  revalidatePath("/san-pham");
  revalidatePath("/cong-ty", "layout");
  revalidatePath(`/noi-bo/quan-tri/${id}`);
  revalidatePath("/noi-bo/quan-tri");
}

/** Lưu các ô chữ, chọn và phân loại của một sản phẩm vào Notion. */
export async function saveProduct(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await requireStaff();
    const id = String(formData.get("id"));
    const properties: Props = {};
    for (const f of TEXT_FIELDS) {
      const v = formData.get(f.key);
      if (v === null) continue;
      properties[f.key] = { rich_text: toRichText(String(v).replace(/\r\n/g, "\n").trim()) };
    }
    for (const key of SELECT_FIELDS) {
      const v = formData.get(key);
      if (v === null) continue;
      const name = String(v).trim().replace(/,/g, " ");
      properties[key] = { select: name ? { name } : null };
    }
    if (formData.get("__categories") !== null) {
      properties[CATEGORY_FIELD] = {
        multi_select: formData.getAll(CATEGORY_FIELD).map((v) => ({ name: String(v) })),
      };
    }
    await notion.pages.update({ page_id: id, properties });
    refresh(id);
    return { ok: true, message: "Đã lưu. Web cập nhật sau vài giây." };
  } catch (e) {
    return { ok: false, message: `Lưu không được: ${(e as Error).message}` };
  }
}

async function currentFiles(id: string) {
  const page = (await notion.pages.retrieve({ page_id: id })) as PageObjectResponse;
  return imagesOf(page).map((img) =>
    img.kind === "file"
      ? { type: "file" as const, name: img.name, file: { url: img.url } }
      : { type: "external" as const, name: img.name, external: { url: img.url } }
  );
}

/** Tải một ảnh lên Notion rồi gắn vào cột "Hình ảnh". `first` = đặt làm ảnh chính. */
export async function uploadImage(_prev: ActionState, formData: FormData): Promise<ActionState> {
  try {
    await requireStaff();
    const id = String(formData.get("id"));
    const file = formData.get("file");
    if (!(file instanceof File) || file.size === 0) return { ok: false, message: "Chưa chọn ảnh." };
    if (!file.type.startsWith("image/")) return { ok: false, message: "File này không phải ảnh." };
    const filename = file.name || "anh-san-pham.jpg";
    const upload = await notion.fileUploads.create({ mode: "single_part", filename, content_type: file.type });
    await notion.fileUploads.send({ file_upload_id: upload.id, file: { filename, data: file } });
    const existing = await currentFiles(id);
    const added = { type: "file_upload" as const, name: filename, file_upload: { id: upload.id } };
    const files = formData.get("first") ? [added, ...existing] : [...existing, added];
    await notion.pages.update({ page_id: id, properties: { [IMAGE_FIELD]: { files } } });
    refresh(id);
    return { ok: true, message: "Đã thêm ảnh." };
  } catch (e) {
    return { ok: false, message: `Tải ảnh không được: ${(e as Error).message}` };
  }
}

/** Xoá hoặc đưa lên đầu một ảnh (theo thứ tự trong cột "Hình ảnh"). */
export async function changeImage(formData: FormData) {
  await requireStaff();
  const id = String(formData.get("id"));
  const index = Number(formData.get("index"));
  const op = String(formData.get("op"));
  const files = await currentFiles(id);
  if (!(index >= 0 && index < files.length)) return;
  const [picked] = files.splice(index, 1);
  if (op === "first") files.unshift(picked);
  await notion.pages.update({ page_id: id, properties: { [IMAGE_FIELD]: { files } } });
  refresh(id);
}

/** Sau khi sửa bảng Google Sheets: bấm để web lấy lại toàn bộ sản phẩm ngay. */
export async function refreshAllProducts() {
  await requireStaff();
  quenBangDaTai();
  updateTag(TAG_PRODUCTS);
  revalidatePath("/", "layout");
}

/** Sau khi sửa bài viết trực tiếp trong Notion: bấm để web lấy lại nội dung mới ngay. */
export async function refreshProduct(formData: FormData) {
  await requireStaff();
  refresh(String(formData.get("id")));
}
