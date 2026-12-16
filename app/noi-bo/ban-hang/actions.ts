"use server";

import { revalidatePath, updateTag } from "next/cache";
import { requireStaff } from "@/lib/admin";
import { chuanHoa, type BangGia } from "@/lib/ban-hang/gia";
import { getPublicProduct } from "@/lib/notion/queries";
import { slugify } from "@/lib/slug";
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

/** Thêm một sản phẩm bán mới: lấy sẵn tên, mã ảnh, quy cách, số đăng ký... từ sản phẩm trên web. */
export async function taoTrangBan(_prev: KetQua, form: FormData): Promise<KetQua> {
  try {
    await requireStaff();
    const id = String(form.get("sanPham") ?? "");
    const sp = id ? await getPublicProduct(id) : null;
    if (!sp || !sp.kiotCode) return { ok: false, message: "Chọn một sản phẩm có ảnh trên web." };
    const slug = slugify(String(form.get("slug") ?? "") || sp.name).slice(0, 60);
    const so = (k: string) => Math.max(0, parseInt(String(form.get(k) ?? "").replace(/\D/g, ""), 10) || 0);
    const gia = so("gia");
    const niemYet = so("niemYet") || gia;
    if (!slug || !gia) return { ok: false, message: "Cần đường dẫn và giá bán 1 chai." };
    const all = await getTatCaBangGia();
    if (all.some((b) => b.slug === slug)) return { ok: false, message: `Đường dẫn /mua/${slug} đã có, đặt tên khác.` };
    const bang = chuanHoa({
      slug,
      niemYet,
      phiShip: 25000,
      mienShip: true,
      mienShipTu: 1,
      mocNoiBat: 1,
      moc: [{ tu: 1, gia, qua: "", giamThem: 0 }],
      ketQua: [],
      danhGia: [],
      noiDung: { dungCho: sp.cropTypes.length ? sp.cropTypes : sp.crops, cachDung: [], luuY: [] },
      trang: {
        notionId: sp.id,
        kiotCode: sp.kiotCode,
        ten: sp.name,
        tenNgan: sp.name,
        moTa: "",
        quyCach: sp.volumes[0] ?? "",
        nhan: sp.activeIngredient && sp.activeIngredient.length <= 40 ? [sp.activeIngredient] : [],
        congDung: [],
        video: "",
        videoNgang: false,
        soDangKy: sp.regNo,
        phanPhoi: sp.distributor ?? "",
        xuatXu: sp.origin,
        an: true,
      },
    });
    if (!bang) return { ok: false, message: "Dữ liệu chưa đúng." };
    await luuBangGia([...all, bang]);
    updateTag(TAG_BANG_GIA);
    revalidatePath("/noi-bo/ban-hang");
    return { ok: true, message: `Đã thêm ${sp.name}. Trang đang tạm ẩn: anh điền công dụng, cách dùng theo nhãn, bỏ dấu "Tạm ẩn" rồi Lưu.` };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "Thêm không được." };
  }
}
