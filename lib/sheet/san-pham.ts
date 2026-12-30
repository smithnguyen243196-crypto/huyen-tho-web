import type { Product } from "@/lib/notion/types";
import { stampedImages } from "@/lib/stamped";
import { classify } from "@/lib/subcategories";
import { slugify } from "@/lib/slug";
import { parseCsv } from "./csv";

/**
 * Bảng "Sản phẩm web Huyên Thọ" trên Google Drive của anh Smith: nơi sửa sản phẩm hiện trên web (thay Notion từ 30/12/2026).
 * Bảng mở quyền "ai có link đều xem được" nên KHÔNG chứa giá hay thông tin nội bộ.
 */
const SHEET_ID = "1GYry5mnpJnJbAspS_nE-qlMPbHZfQ8UFAZWJOoRnf58";
const SHEET_GID = "1500640170"; // trang tính "San pham"
export const SHEET_EDIT_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit#gid=${SHEET_GID}`;

/** Đặt SHEET_SAN_PHAM_CSV=tat để quay về lấy sản phẩm từ Notion; hoặc đặt link CSV khác khi đổi bảng. */
const CSV_URL =
  process.env.SHEET_SAN_PHAM_CSV || `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${SHEET_GID}`;
export const DUNG_SHEET = CSV_URL !== "tat";

export type SheetProduct = Product & { baiViet: string };

const COT = {
  hien: "Hiện trên web",
  ten: "Tên sản phẩm",
  congTy: "Công ty",
  nhom: "Nhóm",
  quyCach: "Quy cách",
  hoatChat: "Hoạt chất / hàm lượng",
  moTa: "Mô tả nhanh",
  congDung: "Công dụng nổi bật",
  lieuDung: "Liều dùng theo nhãn",
  luuY: "Lưu ý khi sử dụng",
  nhaSanXuat: "Nhà sản xuất",
  xuatXu: "Xuất xứ",
  soDangKy: "Số đăng ký",
  baiViet: "Bài viết chi tiết",
  nhomNho: "Nhóm nhỏ",
  cayTrong: "Cây trồng",
  phanLoai: "Phân loại",
  maXep: "Mã xếp",
  maKiot: "Mã KiotViet",
  maWeb: "Mã web (đừng sửa)",
} as const;

const tachMuc = (v: string) => v.split("|").map((x) => x.trim()).filter(Boolean);

/** Nội dung CSV → sản phẩm được hiện trên web (đã bỏ dòng "Không", dòng thiếu tên hoặc chưa có ảnh đóng logo). */
export function docBang(csv: string): SheetProduct[] {
  const [header = [], ...rows] = parseCsv(csv);
  const viTri = new Map(header.map((h, i) => [h.trim(), i]));
  const thieu = [COT.hien, COT.ten, COT.maKiot, COT.maWeb].filter((c) => !viTri.has(c));
  if (thieu.length) throw new Error(`Bảng Google Sheets thiếu cột: ${thieu.join(", ")}`);

  const list: SheetProduct[] = [];
  const daCo = new Set<string>();
  for (const row of rows) {
    const o = (cot: string) => (row[viTri.get(cot) ?? -1] ?? "").replace(/\r\n/g, "\n").trim();
    const ten = o(COT.ten);
    const kiotCode = o(COT.maKiot);
    const images = stampedImages(kiotCode);
    if (!ten || !images.length || /^(không|khong|ko|k|no|false)$/i.test(o(COT.hien).normalize("NFC"))) continue;
    const id = o(COT.maWeb) || slugify(kiotCode);
    if (daCo.has(id)) continue; // chép dòng mà quên xóa "Mã web": giữ dòng đầu
    daCo.add(id);

    const nhom = o(COT.nhom) || null;
    const product: Product = {
      id,
      name: ten,
      price: null,
      images,
      usage: o(COT.lieuDung),
      productType: nhom,
      detailTypes: tachMuc(o(COT.phanLoai)),
      subTypes: [],
      cropTypes: [],
      crops: [],
      usageStages: [],
      distributor: o(COT.congTy) || null,
      priority: null,
      managementLevel: null,
      volumes: o(COT.quyCach) ? [o(COT.quyCach)] : [],
      code: o(COT.maXep) || null,
      kiotCode,
      stamped: true,
      activeIngredient: o(COT.hoatChat),
      shortDesc: o(COT.moTa),
      strengths: o(COT.congDung),
      techNotes: o(COT.luuY),
      manufacturer: o(COT.nhaSanXuat),
      origin: o(COT.xuatXu),
      regNo: o(COT.soDangKy),
    };
    const tuXep = classify(product);
    const nhomNho = tachMuc(o(COT.nhomNho));
    const cayTrong = tachMuc(o(COT.cayTrong));
    list.push({
      ...product,
      productType: tuXep.group,
      detailTypes: product.detailTypes.length ? product.detailTypes : tuXep.group ? [tuXep.group] : [],
      subTypes: nhomNho.length ? nhomNho : tuXep.subTypes,
      cropTypes: cayTrong.length ? cayTrong : tuXep.cropTypes,
      baiViet: o(COT.baiViet),
    });
  }
  if (!list.length) throw new Error("Bảng Google Sheets không có sản phẩm nào");
  return list;
}

/** Nhiều trang cùng làm mới một lúc thì chỉ tải bảng một lần. */
const GIU_MS = 15_000;
let dangTai: { luc: number; ketQua: Promise<SheetProduct[]> } | null = null;

export function quenBangDaTai() {
  dangTai = null;
}

async function tai(): Promise<SheetProduct[]> {
  const res = await fetch(CSV_URL, { cache: "no-store", signal: AbortSignal.timeout(15_000) });
  // Bảng chưa mở quyền xem thì Google trả trang đăng nhập (HTML) chứ không báo lỗi.
  if (!res.ok || !(res.headers.get("content-type") ?? "").includes("text/csv")) {
    throw new Error(`Không đọc được bảng Google Sheets (HTTP ${res.status}); kiểm tra quyền "ai có link đều xem được"`);
  }
  return docBang(await res.text());
}

export function taiBangSanPham(): Promise<SheetProduct[]> {
  if (!dangTai || Date.now() - dangTai.luc > GIU_MS) {
    const lan = { luc: Date.now(), ketQua: tai() };
    lan.ketQua.catch(() => {
      if (dangTai === lan) dangTai = null;
    });
    dangTai = lan;
  }
  return dangTai.ketQua;
}
