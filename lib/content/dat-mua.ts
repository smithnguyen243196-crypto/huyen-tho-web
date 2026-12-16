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
      url: "",
      khung: "doc",
      tieuDe: "Kết quả thực tế sau khi dùng Organic 65",
      moTa: "Rễ trắng ra nhiều, đọt bung đều, lá xanh dày.",
    },
    benefits: [
      { icon: "🌱", title: "Kích rễ mạnh", desc: "Rễ tơ trắng ra nhiều, bộ rễ to khỏe, cây ăn phân tốt hơn." },
      { icon: "🌿", title: "Bung đọt, xanh lá", desc: "Đọt mập, lá xanh và dày, cây lên đều." },
      { icon: "🍈", title: "Dưỡng trái", desc: "Nuôi trái non, trái lớn đều, da bóng đẹp." },
      { icon: "💪", title: "Phục hồi cây suy", desc: "Cây sau thu hoạch, cây già nhanh lại sức." },
    ],
    crops: ["Sầu riêng", "Cây ăn trái", "Rau màu", "Cây công nghiệp", "Hoa kiểng"],
    cachDung: [
      "Bón gốc: pha nước tưới quanh gốc, liều lượng theo hướng dẫn trên nhãn.",
      "Đất được tơi xốp, nâng pH đất chua.",
      "Pha chung được với thuốc BVTV.",
    ],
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
