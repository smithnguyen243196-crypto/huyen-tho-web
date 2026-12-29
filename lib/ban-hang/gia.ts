/**
 * Bảng giá theo số chai và quà tặng cho trang bán hàng chạy quảng cáo (/mua/<slug>).
 * Dữ liệu thật do anh Smith nhập ở /noi-bo/ban-hang và lưu trong Notion.
 * BANG_GIA_MAC_DINH chỉ dùng khi chưa cấu hình Notion.
 */

export type MocGia = {
  /** Mua từ bao nhiêu chai trở lên thì áp dụng mốc này. */
  tu: number;
  /** Giá mỗi chai (đồng). */
  gia: number;
  /** Quà tặng khi đạt mốc, để trống nếu không có. */
  qua: string;
  /** Giảm thêm trên tổng đơn (đồng), 0 nếu không có. */
  giamThem: number;
};

/** Một ảnh/clip "hiệu quả sau khi sử dụng". `anh` = id khối ảnh trong trang Notion bán hàng. */
export type KetQua = { anh: string; tieuDe: string; moTa: string };

/** Một đánh giá thật của khách (anh Smith nhập từ tin nhắn Zalo/điện thoại). */
export type DanhGia = { ten: string; noi: string; cay: string; sao: number; noiDung: string; anh: string; ngay: string };

/** Nội dung quản lý tự sửa được. Mảng trống = dùng nội dung mặc định theo nhãn (lib/content/dat-mua.ts). */
export type NoiDungSua = { dungCho: string[]; cachDung: string[]; luuY: string[] };

/** Thông tin sản phẩm trên trang bán, quản lý sửa ở /noi-bo/ban-hang. Ô trống = dùng mặc định trong lib/content/dat-mua.ts. */
export type TrangSua = {
  notionId: string;
  kiotCode: string;
  ten: string;
  tenNgan: string;
  moTa: string;
  quyCach: string;
  /** Con số nổi bật trên nhãn, vd "Hữu cơ 50%". */
  nhan: string[];
  /** Mỗi dòng "🌱 Tiêu đề: mô tả". */
  congDung: string[];
  video: string;
  videoNgang: boolean;
  soDangKy: string;
  phanPhoi: string;
  xuatXu: string;
  /** Bật: tạm ẩn trang (khách mở link thấy "không tìm thấy"). */
  an: boolean;
  /** Logo công ty: id khối ảnh trong trang Notion bán hàng (tải lên ở quản trị). */
  logo?: string;
};

export type BangGia = {
  slug: string;
  /** Giá niêm yết 1 chai, hiện gạch ngang. */
  niemYet: number;
  /** Phí giao hàng (đồng). */
  phiShip: number;
  /** Bật: miễn phí giao hàng cho đơn từ `mienShipTu` chai. */
  mienShip: boolean;
  mienShipTu: number;
  /** Các mốc, xếp tăng dần theo `tu`. */
  moc: MocGia[];
  /** Mốc được gắn nhãn "Nhiều người chọn". */
  mocNoiBat: number;
  /** Ảnh hiệu quả sau khi sử dụng. */
  ketQua: KetQua[];
  /** Đánh giá của bà con, mới nhất lên đầu. */
  danhGia: DanhGia[];
  /** Dùng cho / Cách dùng / Lưu ý do quản lý sửa. */
  noiDung?: NoiDungSua;
  /** Thông tin sản phẩm do quản lý sửa (bắt buộc với sản phẩm thêm mới trong quản trị). */
  trang?: TrangSua;
};

export const BANG_GIA_MAC_DINH: BangGia[] = [
  {
    slug: "organic-65",
    niemYet: 180000,
    phiShip: 25000,
    mienShip: true,
    mienShipTu: 1,
    mocNoiBat: 10,
    moc: [
      { tu: 1, gia: 165000, qua: "Miễn phí ship", giamThem: 0 },
      { tu: 5, gia: 165000, qua: "1 Áo thun Huyên Thọ", giamThem: 0 },
      { tu: 10, gia: 165000, qua: "Tặng thêm 1 chai", giamThem: 0 },
      { tu: 20, gia: 165000, qua: "Tặng thêm 3 chai", giamThem: 0 },
    ],
    ketQua: [],
    danhGia: [],
  },
  {
    // Chương trình anh Smith gửi 29/12.
    slug: "naxanil-20sc",
    niemYet: 250000,
    phiShip: 15000,
    mienShip: true,
    mienShipTu: 3,
    mocNoiBat: 10,
    moc: [
      { tu: 1, gia: 240000, qua: "", giamThem: 0 },
      { tu: 3, gia: 240000, qua: "Miễn phí ship", giamThem: 0 },
      { tu: 10, gia: 240000, qua: "Tặng thêm 1 chai", giamThem: 0 },
      { tu: 20, gia: 240000, qua: "Tặng thêm 3 chai", giamThem: 0 },
    ],
    ketQua: [],
    danhGia: [],
  },
];

export type TinhGia = {
  soChai: number;
  moc: MocGia;
  donGia: number;
  tienHang: number;
  giamThem: number;
  phiShip: number;
  tong: number;
  /** Tiết kiệm so với giá niêm yết (gồm giảm thêm, không tính ship). */
  tietKiem: number;
  /** Mốc kế tiếp (để nhắc "mua thêm X chai"). */
  mocKe: MocGia | null;
};

export function sapXep(bang: BangGia): BangGia {
  return { ...bang, moc: [...bang.moc].filter((m) => m.tu > 0 && m.gia > 0).sort((a, b) => a.tu - b.tu) };
}

export function tinhGia(bang: BangGia, soChai: number): TinhGia {
  const moc = bang.moc;
  const n = Math.max(1, Math.floor(soChai));
  let hienTai = moc[0];
  for (const m of moc) if (n >= m.tu) hienTai = m;
  const mocKe = moc.find((m) => m.tu > n) ?? null;
  const tienHang = hienTai.gia * n;
  const giamThem = Math.min(hienTai.giamThem, tienHang);
  const phiShip = bang.mienShip && n >= bang.mienShipTu ? 0 : bang.phiShip;
  const tong = tienHang - giamThem + phiShip;
  const tietKiem = Math.max(0, bang.niemYet * n - (tienHang - giamThem));
  return { soChai: n, moc: hienTai, donGia: hienTai.gia, tienHang, giamThem, phiShip, tong, tietKiem, mocKe };
}

export function dong(n: number): string {
  return `${n.toLocaleString("vi-VN")}đ`;
}

/** Kiểm dữ liệu từ Notion/biểu mẫu, bỏ dòng hỏng. */
export function chuanHoa(raw: unknown): BangGia | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const num = (v: unknown, d = 0) => (typeof v === "number" && Number.isFinite(v) ? Math.max(0, Math.round(v)) : d);
  if (typeof r.slug !== "string" || !/^[a-z0-9][a-z0-9-]{1,59}$/.test(r.slug) || !Array.isArray(r.moc)) return null;
  const moc = (r.moc as unknown[])
    .map((m) => {
      const x = (m ?? {}) as Record<string, unknown>;
      return { tu: num(x.tu), gia: num(x.gia), qua: typeof x.qua === "string" ? x.qua.trim() : "", giamThem: num(x.giamThem) };
    })
    .filter((m) => m.tu > 0 && m.gia > 0);
  if (!moc.length) return null;
  const str = (v: unknown, max = 600) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const ketQua = (Array.isArray(r.ketQua) ? r.ketQua : [])
    .map((k) => {
      const x = (k ?? {}) as Record<string, unknown>;
      return { anh: str(x.anh, 64), tieuDe: str(x.tieuDe, 120), moTa: str(x.moTa, 300) };
    })
    .filter((k) => k.anh);
  const danhGia = (Array.isArray(r.danhGia) ? r.danhGia : [])
    .map((d) => {
      const x = (d ?? {}) as Record<string, unknown>;
      return {
        ten: str(x.ten, 60),
        noi: str(x.noi, 80),
        cay: str(x.cay, 60),
        sao: Math.min(5, Math.max(1, num(x.sao, 5))),
        noiDung: str(x.noiDung, 800),
        anh: str(x.anh, 64),
        ngay: str(x.ngay, 20),
      };
    })
    .filter((d) => d.ten && d.noiDung);
  const nd = (r.noiDung ?? {}) as Record<string, unknown>;
  const dong_ = (v: unknown, max: number) =>
    (Array.isArray(v) ? v : []).map((x) => str(x, max)).filter(Boolean).slice(0, 30);
  const noiDung: NoiDungSua = { dungCho: dong_(nd.dungCho, 60), cachDung: dong_(nd.cachDung, 400), luuY: dong_(nd.luuY, 300) };
  const tr = r.trang && typeof r.trang === "object" ? (r.trang as Record<string, unknown>) : null;
  const trang: TrangSua | undefined = tr
    ? {
        notionId: str(tr.notionId, 64),
        kiotCode: str(tr.kiotCode, 40),
        ten: str(tr.ten, 120),
        tenNgan: str(tr.tenNgan, 60),
        moTa: str(tr.moTa, 200),
        quyCach: str(tr.quyCach, 60),
        nhan: dong_(tr.nhan, 40).slice(0, 6),
        congDung: dong_(tr.congDung, 300).slice(0, 8),
        video: str(tr.video, 300),
        videoNgang: Boolean(tr.videoNgang),
        soDangKy: str(tr.soDangKy, 120),
        phanPhoi: str(tr.phanPhoi, 160),
        xuatXu: str(tr.xuatXu, 160),
        an: Boolean(tr.an),
        logo: str(tr.logo, 64),
      }
    : undefined;
  return sapXep({
    slug: r.slug,
    niemYet: num(r.niemYet),
    phiShip: num(r.phiShip),
    mienShip: Boolean(r.mienShip),
    mienShipTu: Math.max(1, num(r.mienShipTu, 1)),
    mocNoiBat: num(r.mocNoiBat),
    moc,
    ketQua,
    danhGia,
    noiDung,
    trang,
  });
}

/** Điểm trung bình và số đánh giá theo từng mức sao. */
export function tongHopDanhGia(list: DanhGia[]) {
  const dem = [0, 0, 0, 0, 0];
  for (const d of list) dem[d.sao - 1]++;
  const tb = list.length ? list.reduce((a, d) => a + d.sao, 0) / list.length : 0;
  return { tb: Math.round(tb * 10) / 10, soLuong: list.length, dem };
}

/** Số ngày giao dự kiến tính từ ngày đặt (giờ Việt Nam). */
export const GIAO_TU_NGAY = 3;
export const GIAO_DEN_NGAY = 5;

/**
 * Ngày giao dự kiến: từ (hôm nay + 3) đến (hôm nay + 5), theo giờ Việt Nam.
 * Vd đặt Thứ Tư 16/12 → "Thứ Bảy 19/12 – Thứ Hai 21/12".
 */
export function ngayGiaoDuKien(now: Date = new Date()): string {
  const fmt = (d: Date) =>
    new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", weekday: "long", day: "2-digit", month: "2-digit" })
      .format(d)
      .replace(/^t/, "T");
  const cong = (n: number) => new Date(now.getTime() + n * 86_400_000);
  return `${fmt(cong(GIAO_TU_NGAY))} – ${fmt(cong(GIAO_DEN_NGAY))}`;
}
