"use server";

import { revalidatePath, updateTag } from "next/cache";
import { requireStaff } from "@/lib/admin";
import { chuanHoa, type BangGia } from "@/lib/ban-hang/gia";
import { TAG_BANG_GIA, getTatCaBangGia, luuBangGia, taiAnhLen } from "@/lib/ban-hang/luu-tru";
import { guiTelegram } from "@/lib/ban-hang/telegram";

export type KetQua = { ok: boolean; message: string } | null;

/** Lưu bảng giá + quà của một sản phẩm (dữ liệu gửi lên dạng JSON trong ô "data"). */
export async function luuGia(_prev: KetQua, form: FormData): Promise<KetQua> {
  try {
    await requireStaff();
    const bang = chuanHoa(JSON.parse(String(form.get("data") ?? "null")));
    if (!bang) return { ok: false, message: "Cần ít nhất một mốc có số chai và giá lớn hơn 0." };
    const all = await getTatCaBangGia();
    const list: BangGia[] = [...all.filter((b) => b.slug !== bang.slug), bang];
    await luuBangGia(list);
    updateTag(TAG_BANG_GIA);
    revalidatePath(`/mua/${bang.slug}`);
    revalidatePath("/noi-bo/ban-hang");
    return { ok: true, message: "Đã lưu. Trang bán hàng cập nhật ngay." };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "Lưu không được." };
  }
}

/** Gửi một tin thử để kiểm tra bot Telegram đã cài đúng chưa. */
export async function thuTelegram(_prev: KetQua): Promise<KetQua> {
  try {
    await requireStaff();
    await guiTelegram("✅ Tin thử từ web Huyên Thọ: đơn đặt hàng sẽ báo về đây.");
    return { ok: true, message: "Đã gửi tin thử, anh mở Telegram xem." };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "Gửi không được." };
  }
}

/** Tải ảnh (đã thu nhỏ trên trình duyệt) lên Notion, trả về id để gắn vào kết quả/đánh giá. */
export async function taiAnh(form: FormData): Promise<{ ok: true; id: string } | { ok: false; message: string }> {
  try {
    await requireStaff();
    const file = form.get("file");
    if (!(file instanceof File) || !file.type.startsWith("image/")) return { ok: false, message: "File này không phải ảnh." };
    return { ok: true, id: await taiAnhLen(file) };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "Tải ảnh không được." };
  }
}
