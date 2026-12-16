/**
 * Trang "Đặt mua" riêng cho sản phẩm đang chạy quảng cáo (Facebook, Zalo...).
 * Đường dẫn: /dat-mua/<slug>, ví dụ huyentho.com/dat-mua/organic-65
 *
 * Thêm video kết quả: dán link YouTube (hoặc link video Facebook) vào `video.url`.
 * Chưa có link thì để trống, trang hiện khung "Video đang cập nhật".
 */

export type OrderVideo = {
  /** Link YouTube (youtube.com/watch?v=..., youtu.be/..., youtube.com/shorts/...) hoặc link video Facebook. */
  url: string;
  /** Video quay dọc (Shorts, Reels) thì để "doc", quay ngang để "ngang". */
  khung: "doc" | "ngang";
  tieuDe: string;
  /** Một câu nói rõ trong video thấy gì, vd: "Vườn sầu riêng anh Tư, Cai Lậy, 15 ngày sau tưới". */
  moTa?: string;
};

export type OrderBenefit = { icon: string; title: string; desc: string };

export type OrderPage = {
  slug: string;
  /** Id trang Notion của sản phẩm (để liên kết về trang chi tiết). */
  notionId: string;
  kiotCode: string;
  name: string;
  /** Tên ngắn dùng trong nút và tin nhắn đặt hàng. */
  shortName: string;
  /** Dòng ngắn dưới tên, nói sản phẩm là gì. */
  tagline: string;
  quyCach: string;
  /** Các con số nổi bật trên nhãn. */
  badges: string[];
  video: OrderVideo;
  benefits: OrderBenefit[];
  crops: string[];
  cachDung: string[];
  /** Lựa chọn số lượng khi đặt. */
  soLuong: string[];
  /** Tổ chức chịu trách nhiệm đưa sản phẩm ra thị trường (theo nhãn), bắt buộc khi quảng cáo phân bón. Để trống thì trang ghi "theo nhãn". */
  donViChiuTrachNhiem?: string;
  /** Số quyết định công nhận lưu hành (phân bón) hoặc số đăng ký (thuốc), nếu có. */
  soDangKy?: string;
  /** Đơn vị phân phối ghi trên nhãn (nếu khác đơn vị đăng ký). */
  phanPhoi?: string;
  /** Lưu ý an toàn, bảo quản theo nhãn. */
  luuY?: string[];
  /** Xuất xứ / loại sản phẩm, vd "Thổ Nhĩ Kỳ · Loại phân bón: hữu cơ · Bón rễ". */
  xuatXu?: string;
  /** Logo công ty (đăng ký/phân phối) hiện ở đầu trang. */
  logo?: string;
};

export const ORDER_PAGES: OrderPage[] = [
  {
    slug: "organic-65",
    notionId: "41b71898-ce7d-81b4-830b-d7d0957151cb",
    kiotCode: "SP1234452",
    name: "Organic 65 (Greengro HH)",
    shortName: "Organic 65",
    tagline: "Phân bón hữu cơ bón gốc dạng nước, nhập khẩu Thổ Nhĩ Kỳ",
    quyCach: "Chai 450ml",
    badges: ["Hữu cơ 50%", "Axit fulvic 1,6%", "Đạm 3%"],
    video: {
      url: "https://youtube.com/shorts/HE-yKejYQGA",
      khung: "doc",
      tieuDe: "Hiệu quả sau khi sử dụng Organic 65",
      moTa: "Bấm để xem video thực tế.",
    },
    benefits: [
      // Theo mục "Công dụng" trên nhãn chai.
      { icon: "🌱", title: "Kích rễ mạnh", desc: "Siêu kích rễ, dưỡng rễ to khỏe. Đất tơi xốp, nâng pH." },
      { icon: "🌿", title: "Bung đọt, xanh lá", desc: "Bung đọt mạnh, mập đọt, xanh lá, dày lá." },
      { icon: "🍈", title: "Dưỡng trái", desc: "Dưỡng trái non, thúc to trái, trái bóng da." },
      { icon: "💪", title: "Phục hồi cây suy", desc: "Phục hồi cây suy sau thu hoạch, tăng sức sống cho cây già." },
    ],
    crops: ["Cây ăn trái", "Sầu riêng", "Rau màu", "Cây lương thực", "Cây công nghiệp", "Hoa kiểng"],
    // Theo mục "Hướng dẫn sử dụng" trên nhãn: phương thức bón rễ (tưới gốc).
    cachDung: [
      "Pha 1 lít phân với 400 lít nước, tưới gốc.",
      "Cây ăn trái: 45–65 lít phân/ha/lần, tưới gốc lúc ra hoa, nuôi trái và sau thu hoạch.",
      "Rau màu: 40–55 lít phân/ha/lần, tưới gốc 2 lần/vụ (5–7 ngày và 20–25 ngày sau gieo trồng).",
      "Cây công nghiệp dài ngày: 50–70 lít phân/ha/lần, tưới gốc sau thu hoạch hoặc khi trồng mới, định kỳ 40–50 ngày/lần.",
      "Cây lương thực, cây hoa kiểng và các cây khác: xem hướng dẫn chi tiết trên nhãn.",
      "Có thể pha chung với thuốc BVTV.",
    ],
    luuY: [
      "Bảo quản nơi khô ráo, thoáng mát. Để xa tầm tay trẻ em.",
      "Không ăn uống khi bón. Rửa sạch tay sau khi sử dụng.",
      "Hạn dùng 36 tháng kể từ ngày sản xuất.",
    ],
    donViChiuTrachNhiem: "Công ty Cổ phần Vật tư Nông nghiệp Huy Hoàng (đơn vị đăng ký)",
    phanPhoi: "Công ty TNHH Giải pháp Nông nghiệp AgriPlus",
    soDangKy: "315/QĐ-TTTV-PB ngày 15/05/2025",
    xuatXu: "Thổ Nhĩ Kỳ · Loại phân bón: hữu cơ · Bón rễ",
    // Logo anh Smith gửi 16/12; quản lý có thể đổi ở /noi-bo/ban-hang.
    logo: "/logos/agriplus.png",
    soLuong: ["1 chai", "5 chai", "10 chai", "1 thùng"],
  },
];

export function getOrderPage(slug: string): OrderPage | null {
  return ORDER_PAGES.find((p) => p.slug === slug) ?? null;
}

/** Tìm trang đặt mua theo id Notion (so cả dạng có/không gạch nối). */
export function orderPageForProduct(notionId: string): OrderPage | null {
  const norm = (s: string) => s.replace(/-/g, "").toLowerCase();
  return ORDER_PAGES.find((p) => norm(p.notionId) === norm(notionId)) ?? null;
}

/** Đổi link video thành link nhúng. */
export function videoEmbed(url: string): { kind: "youtube"; id: string; src: string } | { kind: "facebook"; src: string } | null {
  const u = url.trim();
  if (!u) return null;
  const yt = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/);
  if (yt) return { kind: "youtube", id: yt[1], src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0&playsinline=1` };
  if (/facebook\.com|fb\.watch/.test(u)) {
    return { kind: "facebook", src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(u)}&show_text=false&autoplay=true` };
  }
  return null;
}
