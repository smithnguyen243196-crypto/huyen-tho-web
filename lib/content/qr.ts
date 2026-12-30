/**
 * Trang mở ra khi khách quét mã QR in trên nhãn chai: /qr/<slug>.
 * Mã QR đã in thì KHÔNG đổi được, nên không đổi hay xóa slug đã in. Nội dung thì sửa thoải mái.
 */
export const QR_BASE = "https://sanpham.huyentho.com/qr";

export type QrPage = {
  slug: string;
  ten: string;
  hieu: string;
  loai: string;
  quyCach: string;
  tomTat: string;
  nhanTruoc: string;
  anhBia: string;
  logo: string;
  dacTinh: string[];
  dichHai: { ten: string; cay: string; anh: string }[];
  gocThuoc: { ten: string; hamLuong: string; congDung: string }[];
  cachDung: { cay: string; dichHai: string; dong: { nhan: string; giaTri: string }[] }[];
  cachLy: string;
  canhBao: string[];
  anToan: { tieuDe: string; y: string[] }[];
  phapLy: { nhan: string; giaTri: string }[];
};

export const QR_PAGES: QrPage[] = [
  {
    // Nội dung theo nhãn "chai vuông v4" anh Smith gửi 30/12/2026.
    // Riêng liều cà phê lấy theo đăng ký số 3958/CNĐKT-BVTV (0,05%), vì nhãn v4 ghi chung 20–25 ml/bình 25 lít cho cả lúa và cà phê.
    slug: "tam-ho",
    ten: "Akulagold 260EW",
    hieu: "Tam Hổ",
    loai: "Thuốc trừ sâu",
    quyCach: "Chai 450 ml",
    tomTat: "Trừ rầy nâu, sâu đục thân hại lúa và rệp sáp hại cà phê.",
    nhanTruoc: "/qr-anh/tam-ho/nhan-truoc.webp",
    anhBia: "/qr-anh/tam-ho/tam-ho.webp",
    logo: "/logos/agriplus.png",
    dacTinh: ["Tiếp xúc", "Vị độc", "Lưu dẫn", "Xông hơi", "Diệt trứng rầy"],
    dichHai: [
      { ten: "Rầy nâu", cay: "Lúa", anh: "/qr-anh/tam-ho/ray-nau.webp" },
      { ten: "Sâu đục thân", cay: "Lúa", anh: "/qr-anh/tam-ho/sau-duc-than.webp" },
      { ten: "Rệp sáp", cay: "Cà phê", anh: "/qr-anh/tam-ho/rep-sap.webp" },
    ],
    gocThuoc: [
      { ten: "Profenofos", hamLuong: "200 g/l", congDung: "Thấm sâu qua mặt lá. Sâu bị trừ cả khi dính thuốc lẫn khi ăn lá đã phun." },
      { ten: "Thiamethoxam", hamLuong: "50 g/l", congDung: "Lưu dẫn theo nhựa cây. Rầy, rệp chích hút nhựa là trúng thuốc." },
      { ten: "Beta-cypermethrin", hamLuong: "10 g/l", congDung: "Tác động lên thần kinh, làm sâu rầy tê liệt nhanh khi dính thuốc." },
    ],
    cachDung: [
      {
        cay: "Lúa",
        dichHai: "Rầy nâu, sâu đục thân",
        dong: [
          { nhan: "Liều lượng", giaTri: "0,5 lít/ha" },
          { nhan: "Pha bình", giaTri: "20–25 ml cho bình 25 lít" },
          { nhan: "Lượng nước", giaTri: "400–500 lít/ha" },
          { nhan: "Lúc phun", giaTri: "Khi sâu, rầy tuổi 1–2" },
        ],
      },
      {
        cay: "Cà phê",
        dichHai: "Rệp sáp",
        dong: [
          { nhan: "Nồng độ", giaTri: "0,05%" },
          { nhan: "Pha bình", giaTri: "12,5 ml cho bình 25 lít" },
          { nhan: "Lúc phun", giaTri: "Khi có khoảng 5–7 con/chùm quả" },
          { nhan: "Cách phun", giaTri: "Phun ướt đều cây" },
        ],
      },
    ],
    cachLy: "14 ngày",
    canhBao: ["Có hại nếu hít phải", "Có hại nếu nuốt phải", "Có hại khi tiếp xúc với da"],
    anToan: [
      {
        tieuDe: "Khi pha và phun",
        y: [
          "Mang găng tay, ủng, khẩu trang, kính và đồ bảo hộ.",
          "Không hút thuốc, ăn hoặc uống. Tránh để thuốc dính vào miệng, da và mắt.",
          "Tránh xa vật nuôi. Không để thuốc chảy xuống ao cá, kênh mương.",
        ],
      },
      {
        tieuDe: "Nếu bị dính thuốc",
        y: [
          "Cởi ngay quần áo dính thuốc, rửa kỹ chỗ dính bằng nhiều nước.",
          "Nếu thấy mệt, khó thở hoặc lỡ nuốt phải: gọi 115 hoặc đến cơ sở y tế gần nhất, mang theo chai thuốc.",
        ],
      },
      {
        tieuDe: "Sau khi phun",
        y: ["Rửa tay chân, tắm và giặt sạch đồ bảo hộ.", "Rửa vỏ chai 3 lần rồi bỏ đúng nơi quy định. Không dùng lại vỏ chai."],
      },
      {
        tieuDe: "Bảo quản",
        y: ["Để xa tầm với của trẻ em, xa thức ăn và vật nuôi.", "Giữ kín trong chai gốc, nơi khô thoáng, không quá 30°C."],
      },
    ],
    phapLy: [
      { nhan: "Số đăng ký", giaTri: "3958/CNĐKT-BVTV" },
      { nhan: "Hạn sử dụng", giaTri: "2 năm kể từ ngày sản xuất. Ngày sản xuất và số lô xem trên bao bì." },
      { nhan: "Sản xuất tại", giaTri: "Công ty Cổ phần VT Chem, Lô G05-01 Đường số 3, KCN Đức Hòa 1, xã Mỹ Hạnh, tỉnh Tây Ninh" },
      { nhan: "Đơn vị đăng ký", giaTri: "Công ty Cổ phần Thuốc BVTV Việt Trung" },
      { nhan: "Đơn vị phân phối", giaTri: "Công ty TNHH Giải pháp Nông nghiệp AgriPlus" },
    ],
  },
];

export const getQrPage = (slug: string) => QR_PAGES.find((p) => p.slug === slug);
