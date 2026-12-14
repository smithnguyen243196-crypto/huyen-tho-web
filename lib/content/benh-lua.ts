/**
 * Bài viết các bệnh hại chính trên lúa (ĐBSCL), cho trang Kiến thức cây trồng > Lúa > Bệnh hại.
 *
 * Nguyên tắc biên soạn:
 * - Chỉ nêu hoạt chất còn trong Danh mục thuốc BVTV được phép sử dụng tại Việt Nam
 *   (Thông tư 75/2025/TT-BNNMT, sửa đổi bởi Thông tư 28/2026/TT-BNNMT). Không nêu carbendazim,
 *   benomyl, thiophanate-methyl (đã loại khỏi danh mục từ 2017) và kháng sinh dùng trong y tế.
 * - Không ghi liều lượng: liều và cách pha luôn theo nhãn sản phẩm đã đăng ký.
 * - `productAi` dùng để gợi ý sản phẩm trên web có hoạt chất phù hợp (so trên chữ đã bỏ dấu, chữ thường).
 */

export type Source = { title: string; url: string };

export type Active = {
  /** Tên hoạt chất. */
  name: string;
  /** Nhóm cơ chế (mã FRAC/IRAC) và ghi chú ngắn dễ hiểu. */
  note: string;
};

export type RiceDisease = {
  slug: string;
  name: string;
  /** Tên gọi khác ngoài ruộng. */
  aka?: string;
  kind: "Nấm" | "Vi khuẩn" | "Virus" | "Nhiều tác nhân";
  emoji: string;
  /** Một câu tóm tắt cho thẻ danh sách. */
  summary: string;
  pathogen: string;
  symptoms: { part: string; text: string }[];
  conditions: string[];
  stages: string;
  damage?: string;
  cultural: string[];
  /** Lời dẫn trước danh sách hoạt chất. */
  chemicalIntro: string;
  actives: Active[];
  timing: string[];
  /** Nhóm sản phẩm trên web để gợi ý (khớp "Loại Thuốc"). */
  productGroups: string[];
  /** Hoạt chất để lọc sản phẩm gợi ý (chữ thường, không dấu). */
  productAi: RegExp;
  /** Từ khóa trong tên/công dụng sản phẩm, để xếp sản phẩm ghi rõ bệnh này lên trước. */
  productText?: RegExp;
  sources: Source[];
};

const SRC = {
  vienLua: {
    title: "Viện Lúa ĐBSCL – Tài liệu tập huấn nông dân bài 9: Ra quyết định giai đoạn lúa tượng đòng đến trổ",
    url: "https://www.clrri.org/ver2/uploads/FARMERS_9%20.pdf",
  },
  vienLuaVangLun: {
    title: "Viện Lúa ĐBSCL – Phạm Văn Dư và cs., Bệnh vàng lùn hại lúa: tác nhân, hiện trạng (Omonrice 15, 2007)",
    url: "https://www.clrri.org/ver2/uploads/noidung/15-12.pdf",
  },
  corteva: {
    title: "Corteva Việt Nam – Kiến thức nhà nông: Các loại bệnh trên cây lúa",
    url: "https://www.corteva.com/vn/kien-thuc-nha-nong/cac-loai-benh-tren-cay-lua.html",
  },
  baoDaoOn: {
    title: "Báo Nông nghiệp & Môi trường – Đối phó bệnh đạo ôn cổ bông hại lúa",
    url: "https://nongnghiepmoitruong.vn/doi-pho-benh-dao-on-co-bong-hai-lua-d240286.html",
  },
  baoTroSach: {
    title: "Báo Nông nghiệp & Môi trường – Giải pháp giúp lúa trổ sạch bệnh",
    url: "https://nongnghiepmoitruong.vn/giai-phap-giup-lua-tro-sach-benh-d320858.html",
  },
  danhMuc: {
    title: "Thông tư 28/2026/TT-BNNMT sửa đổi Danh mục thuốc BVTV được phép sử dụng (Thông tư 75/2025/TT-BNNMT)",
    url: "https://thuvienphapluat.vn/van-ban/linh-vuc-khac/thong-tu-28-2026-tt-bnnmt-sua-doi-thong-tu-75-2025-tt-bnnmt-713084.aspx",
  },
  tnauSocViKhuan: {
    title: "TNAU Agritech Portal – Bacterial leaf streak (Xanthomonas oryzae pv. oryzicola)",
    url: "https://agritech.tnau.ac.in/expert_system/paddy/cpdisbls.html",
  },
  tnauDomNau: {
    title: "TNAU Agritech Portal – Brown spot (Helminthosporium oryzae)",
    url: "https://agritech.tnau.ac.in/expert_system/paddy/cpdisbrownspot.html",
  },
  tnauThoiBe: {
    title: "TNAU Agritech Portal – Sheath rot (Sarocladium oryzae)",
    url: "https://agritech.tnau.ac.in/expert_system/paddy/cpdissrsb.html",
  },
  tnauLuaVon: {
    title: "TNAU Agritech Portal – Bakanae (Gibberella fujikuroi)",
    url: "https://agritech.tnau.ac.in/expert_system/paddy/cpdisbakanae.html",
  },
  tnauThoiThan: {
    title: "TNAU Agritech Portal – Stem rot (Sclerotium oryzae)",
    url: "https://agritech.tnau.ac.in/expert_system/paddy/cpdisstemrot.html",
  },
  ucIpmThoiThan: {
    title: "UC IPM (Đại học California) – Stem rot of rice",
    url: "https://ipm.ucanr.edu/agriculture/rice/stem-rot-of-rice",
  },
} satisfies Record<string, Source>;

const FUNGI = ["Thuốc Trừ Bệnh"];

export const RICE_DISEASES: RiceDisease[] = [
  {
    slug: "dao-on",
    name: "Bệnh đạo ôn",
    aka: "cháy lá, thối cổ bông, cháy cổ gié",
    kind: "Nấm",
    emoji: "🔥",
    summary: "Bệnh nguy hiểm nhất trên lúa: cháy lá lúc mạ – đẻ nhánh, thối cổ bông làm bông bạc, lép trắng.",
    pathogen:
      "Nấm Pyricularia oryzae (tên khác Magnaporthe oryzae). Bào tử bay theo gió và sương, nảy mầm nhanh khi lá ướt. Nấm tồn tại trên rơm rạ, lúa chét và cỏ dại.",
    symptoms: [
      { part: "Trên lá", text: "Lúc đầu là chấm nhỏ màu xanh xám như bị nhúng nước, sau lớn thành vết hình mắt én (hình thoi) tâm xám trắng, viền nâu. Nhiều vết nối lại làm lá cháy khô như bị lửa táp." },
      { part: "Trên đốt thân", text: "Đốt thân thâm đen, teo lại, cây dễ gãy gập ngang đốt." },
      { part: "Trên cổ bông, cổ gié", text: "Vết nâu đen bao quanh cổ bông. Nhiễm sớm thì bông bạc trắng, lép hoàn toàn; nhiễm muộn thì hạt lửng, bông dễ gãy gục." },
      { part: "Trên hạt", text: "Đốm tròn màu nâu, tâm xám trắng, làm hạt lép lửng và giảm phẩm chất gạo." },
    ],
    conditions: [
      "Ẩm độ cao, sương mù nhiều, đêm lạnh và ngày nắng; nhiệt độ khoảng 20–28°C. Vụ Đông Xuân ở ĐBSCL thường nặng nhất.",
      "Bón thừa đạm hoặc bón đạm muộn, lá lúa xanh đậm, mềm, rủ.",
      "Sạ dày, ruộng rậm rạp, thiếu nước, ruộng khô.",
      "Giống nhiễm bệnh; ruộng hoặc khu vực vụ trước đã có đạo ôn.",
    ],
    stages:
      "Đạo ôn lá: từ giai đoạn mạ đến đẻ nhánh rộ (khoảng 15–45 ngày sau sạ). Đạo ôn cổ bông: từ lúc lúa trổ đến ngậm sữa, nhất là khi trổ gặp trời âm u, sương nhiều.",
    damage: "Giảm năng suất 10–80% tùy thời điểm nhiễm; đạo ôn cổ bông có thể làm giảm 30–60% năng suất.",
    cultural: [
      "Chọn giống ít nhiễm đạo ôn, hạt giống sạch bệnh; vệ sinh rơm rạ, lúa chét, cỏ bờ.",
      "Sạ thưa vừa phải (khoảng 80–100 kg giống/ha), sạ hàng hoặc cấy giúp ruộng thông thoáng.",
      "Bón phân cân đối N-P-K, không bón thừa đạm; khi ruộng chớm bệnh thì ngưng bón đạm, không phun phân bón lá có đạm.",
      "Bổ sung kali và silic giúp lá cứng, ít bị nấm xâm nhập. Giữ nước ruộng, không để ruộng khô.",
    ],
    chemicalIntro:
      "Đạo ôn cần phun sớm khi vết bệnh mới xuất hiện; với cổ bông thì phải phun phòng, vì khi đã thấy cổ bông thâm đen thì phun không cứu được. Nên luân phiên các nhóm hoạt chất khác nhau để nấm khỏi quen thuốc.",
    actives: [
      { name: "Tricyclazole", note: "FRAC 16.1 – ngăn nấm tạo sắc tố melanin nên nấm không đâm xuyên được vào lá; thuốc đặc trị, phòng là chính." },
      { name: "Fenoxanil", note: "FRAC 16.2 – cùng hướng ức chế melanin như tricyclazole, lưu dẫn tốt, phòng đạo ôn lá và cổ bông." },
      { name: "Isoprothiolane", note: "FRAC 6 – lưu dẫn mạnh, vừa phòng vừa trị, có thêm tác dụng giúp lúa phục hồi." },
      { name: "Kasugamycin", note: "FRAC 24 – kháng sinh nông nghiệp, ức chế tổng hợp protein của nấm; còn trị được một số bệnh vi khuẩn." },
      { name: "Azoxystrobin, Trifloxystrobin", note: "FRAC 11 (nhóm strobilurin) – chặn hô hấp của nấm, phổ rộng; thường phối hợp với difenoconazole, propiconazole hoặc tebuconazole." },
    ],
    timing: [
      "Đạo ôn lá: phun khi thấy vết bệnh mới trên lá, nhất là khi thời tiết đang thuận lợi cho bệnh; ruộng bệnh nặng phun lại sau 5–7 ngày theo nhãn.",
      "Đạo ôn cổ bông: phun phòng lần 1 khi lúa bắt đầu trổ lác đác, trước khi cổ bông thoát khỏi nách lá đòng; phun lần 2 sau trổ theo nhãn (Viện Lúa ĐBSCL khuyến cáo 2 lần, trước và sau trổ, cách nhau khoảng 14 ngày). Ruộng đã có đạo ôn lá thì càng phải phun phòng.",
    ],
    productGroups: FUNGI,
    productAi: /tricyclazole|fenoxanil|isoprothiolane|kasugamycin|azoxystrobin|trifloxystrobin/,
    productText: /dao on|chay la|co bong/,
    sources: [SRC.vienLua, SRC.corteva, SRC.baoDaoOn, SRC.danhMuc],
  },
  {
    slug: "kho-van",
    name: "Bệnh khô vằn",
    aka: "đốm vằn",
    kind: "Nấm",
    emoji: "🐯",
    summary: "Vết vằn da hổ trên bẹ lá sát mặt nước, lan dần lên lá đòng làm lúa lép lửng; nặng ở ruộng rậm, thừa đạm.",
    pathogen:
      "Nấm Rhizoctonia solani. Nấm tạo hạch nhỏ màu nâu, nổi trên mặt nước và tồn tại lâu trong đất, rơm rạ; hạch trôi theo nước bám vào bẹ lúa rồi gây bệnh.",
    symptoms: [
      { part: "Trên bẹ lá", text: "Vết hình bầu dục màu xanh xám như bị luộc, ở bẹ sát mặt nước. Vết lớn dần, tâm xám trắng, viền nâu, nối lại thành mảng loang lổ như da hổ (vằn vện)." },
      { part: "Trên lá", text: "Vết bệnh lan lên phiến lá, làm lá vàng rồi khô cháy; bệnh nặng làm khô cả bụi lúa." },
      { part: "Trên bông", text: "Bệnh lên tới bẹ lá đòng thì bông trổ không thoát, hạt lép lửng nhiều." },
      { part: "Dấu hiệu nhận biết", text: "Gần vết bệnh có thể thấy hạch nấm tròn nhỏ, màu nâu, cỡ hạt cải." },
    ],
    conditions: [
      "Thời tiết nóng ẩm (khoảng 28–32°C), mưa nhiều; vụ Hè Thu, Thu Đông thường nặng.",
      "Sạ dày, ruộng rậm, bón thừa đạm, mực nước ruộng cao.",
      "Ruộng vụ trước bị bệnh, nhiều hạch nấm trong đất và rơm rạ.",
    ],
    stages: "Bắt đầu từ cuối đẻ nhánh, phát triển mạnh từ khi lúa làm đòng đến trổ bông.",
    damage: "Thường giảm năng suất 5–20%, bệnh nặng làm lép lửng nhiều.",
    cultural: [
      "Sạ thưa, bón cân đối N-P-K, không bón thừa đạm, bón đủ kali.",
      "Vệ sinh đồng ruộng, vớt bỏ rác và hạch nấm trôi nổi khi làm đất; xử lý rơm rạ (có thể dùng chế phẩm Trichoderma).",
      "Khi bệnh xuất hiện, rút cạn nước phơi ruộng vài ngày để hạn chế bệnh lan.",
    ],
    chemicalIntro:
      "Phun khi bệnh mới xuất hiện ở bẹ dưới, nhiều bụi có vết bệnh. Phun kỹ vào phần gốc và bẹ lúa, dùng đủ lượng nước theo nhãn để thuốc xuống tới gốc.",
    actives: [
      { name: "Validamycin", note: "Kháng sinh nông nghiệp (FRAC U18) – làm nấm khô vằn ngừng lan, an toàn cho lúa; thuốc truyền thống trị khô vằn." },
      { name: "Hexaconazole, Tebuconazole, Propiconazole, Difenoconazole", note: "FRAC 3 (nhóm triazole) – lưu dẫn, vừa phòng vừa trị, phổ rộng nhiều bệnh nấm." },
      { name: "Thifluzamide", note: "FRAC 7 (nhóm SDHI) – chặn hô hấp của nấm, hiệu lực kéo dài trên khô vằn." },
      { name: "Pencycuron", note: "FRAC 20 – chuyên trị nấm Rhizoctonia gây khô vằn." },
      { name: "Azoxystrobin", note: "FRAC 11 – thường phối hợp với difenoconazole hoặc hexaconazole để trị khô vằn và nuôi lá đòng." },
    ],
    timing: [
      "Phun lần 1 khi bệnh chớm xuất hiện (thường từ cuối đẻ nhánh – làm đòng).",
      "Nếu bệnh còn phát triển, phun lần 2 sau 7–10 ngày theo nhãn; không để bệnh leo lên lá đòng.",
    ],
    productGroups: FUNGI,
    productAi: /validamycin|hexaconazole|tebuconazole|propiconazole|difenoconazole|thifluzamide|pencycuron|azoxystrobin/,
    productText: /kho van|dom van/,
    sources: [SRC.vienLua, SRC.corteva, SRC.danhMuc],
  },
  {
    slug: "lem-lep-hat",
    name: "Bệnh lem lép hạt",
    aka: "lem hạt, lép hạt, thối hạt",
    kind: "Nhiều tác nhân",
    emoji: "🌾",
    summary: "Vỏ trấu đốm nâu, đen, hạt lép lửng; do nhiều loại nấm và vi khuẩn tấn công lúc lúa trổ – ngậm sữa.",
    pathogen:
      "Do nhiều tác nhân cùng gây ra: các loại nấm (Bipolaris oryzae, Curvularia lunata, Sarocladium oryzae, Fusarium spp., Alternaria padwickii, nấm đạo ôn) và vi khuẩn (Burkholderia glumae gây thối hạt vi khuẩn, Pseudomonas fuscovaginae). Nhện gié và bọ xít hôi chích hút hạt cũng làm bệnh nặng thêm.",
    symptoms: [
      { part: "Trên vỏ trấu", text: "Xuất hiện đốm nhỏ hoặc mảng màu nâu, nâu đen, đôi khi hồng (do Fusarium) phủ một phần hay cả hạt." },
      { part: "Trên hạt", text: "Hạt lép, lửng, gạo bị đổi màu, dễ gãy khi xay, giảm giá bán." },
      { part: "Thối hạt do vi khuẩn", text: "Hạt vàng nhạt, lép từ phần gốc hạt, bông lép đứng thẳng; thường thành từng chòm trong ruộng, nặng khi trời nóng." },
    ],
    conditions: [
      "Mưa nhiều, ẩm độ cao, sương nhiều đúng lúc lúa trổ bông – ngậm sữa.",
      "Trời nóng (trên 30°C) khi lúa trổ làm thối hạt vi khuẩn phát triển mạnh.",
      "Bón thừa đạm, thiếu kali; ruộng có nhiều nhện gié, bọ xít hôi.",
      "Dùng hạt giống nhiễm bệnh từ vụ trước.",
    ],
    stages: "Từ khi lúa trổ đến ngậm sữa, chắc xanh.",
    damage: "Giảm năng suất và phẩm chất gạo; ruộng bệnh nặng hạt lép nhiều, gạo đổi màu, bán bị ép giá.",
    cultural: [
      "Dùng hạt giống sạch bệnh, xử lý hạt giống trước khi ngâm ủ.",
      "Bón phân cân đối, bón đủ kali giai đoạn làm đòng – nuôi hạt, không bón thừa đạm.",
      "Quản lý tốt nhện gié, bọ xít hôi trong giai đoạn làm đòng – trổ.",
      "Xuống giống tập trung, tránh để lúa trổ đúng lúc mưa dầm.",
    ],
    chemicalIntro:
      "Lem lép hạt chủ yếu là phòng: phun đúng 2 thời điểm quanh lúc trổ để bảo vệ bông. Chọn thuốc phổ rộng (thường là hỗn hợp 2 hoạt chất) có đăng ký trừ lem lép hạt trên lúa.",
    actives: [
      { name: "Propiconazole + Difenoconazole", note: "FRAC 3 – hỗn hợp triazole phổ rộng, giúp hạt sáng, giảm lem lép; dùng phổ biến khi lúa trổ." },
      { name: "Azoxystrobin + Difenoconazole", note: "FRAC 11 + 3 – vừa trị nấm vừa giữ lá đòng xanh lâu, giúp nuôi hạt." },
      { name: "Tebuconazole + Trifloxystrobin", note: "FRAC 3 + 11 – phổ rộng, phòng lem lép hạt và đạo ôn cổ bông." },
      { name: "Hexaconazole, Prochloraz", note: "FRAC 3 – trừ nhiều loại nấm gây đốm hạt." },
      { name: "Oxolinic acid", note: "Thuốc trừ vi khuẩn (FRAC 31) – dùng khi lem lép do thối hạt vi khuẩn, chọn sản phẩm có đăng ký trên lúa." },
    ],
    timing: [
      "Phun lần 1 khi lúa trổ lác đác (khoảng 5%), lần 2 khi lúa trổ đều; phun vào sáng sớm hoặc chiều mát, tránh lúc lúa đang phơi màu buổi trưa.",
      "Nếu trời mưa dầm kéo dài lúc trổ, có thể phun thêm lần 3 khi lúa ngậm sữa theo hướng dẫn trên nhãn.",
    ],
    productGroups: FUNGI,
    productAi: /propiconazole|difenoconazole|tebuconazole|hexaconazole|prochloraz|azoxystrobin|trifloxystrobin|oxolinic/,
    productText: /lem lep|lep hat|vang hat|sang hat/,
    sources: [SRC.corteva, SRC.baoTroSach, SRC.vienLua, SRC.danhMuc],
  },
  {
    slug: "bac-la",
    name: "Bệnh bạc lá (cháy bìa lá)",
    aka: "cháy bìa lá vi khuẩn",
    kind: "Vi khuẩn",
    emoji: "💧",
    summary: "Vi khuẩn làm cháy dọc mép lá thành vệt trắng bạc, lan mạnh sau mưa bão; phòng là chính.",
    pathogen:
      "Vi khuẩn Xanthomonas oryzae pv. oryzae. Vi khuẩn vào cây qua vết thương và lỗ thủy khổng ở mép lá, lan theo nước ruộng, mưa gió và qua người, dụng cụ đi lại trong ruộng ướt.",
    symptoms: [
      { part: "Trên lá", text: "Vết bệnh bắt đầu từ chóp lá hoặc mép lá, màu xanh tái rồi vàng, lan dọc theo mép lá; ranh giới giữa phần bệnh và phần xanh gợn sóng. Về sau vết bệnh chuyển màu trắng bạc hoặc xám, lá khô cháy." },
      { part: "Dịch vi khuẩn", text: "Sáng sớm trên vết bệnh mới có giọt dịch nhỏ màu vàng đục, khô lại thành hạt cứng." },
      { part: "Trên mạ, lúa non", text: "Thể héo xanh (kresek): lá cuộn lại, héo rũ cả cây." },
      { part: "Cách thử nhanh", text: "Cắt một đoạn lá bệnh cắm vào ly nước trong, vài phút sau thấy dòng đục như khói chảy ra từ vết cắt là vi khuẩn." },
    ],
    conditions: [
      "Sau mưa bão, gió mạnh làm lá rách, trầy xước; nhiệt độ khoảng 25–30°C, ẩm độ cao.",
      "Ruộng ngập úng, bón thừa đạm, cắt lá mạ khi cấy.",
      "Giống nhiễm bệnh.",
    ],
    stages: "Có thể gây hại từ mạ, nhưng thường nặng từ đẻ nhánh đến làm đòng – trổ bông.",
    damage: "Giảm năng suất 10–50% khi bệnh nặng trước trổ.",
    cultural: [
      "Giống kháng hoặc ít nhiễm là biện pháp hiệu quả nhất.",
      "Bón cân đối, ít đạm, nhiều kali; khi thấy bệnh thì ngưng bón đạm, bón thêm kali.",
      "Giữ mực nước ruộng vừa phải; không cho nước từ ruộng bệnh chảy sang ruộng khác.",
      "Không đi lại, không phun xịt khi ruộng còn ướt sương để tránh lây lan.",
      "Vệ sinh tàn dư, lúa chét, cỏ dại ký chủ sau thu hoạch.",
    ],
    chemicalIntro:
      "Thuốc trừ vi khuẩn chỉ giúp hạn chế bệnh lan, không chữa khỏi phần lá đã cháy. Theo Viện Lúa ĐBSCL, biện pháp chính vẫn là giống kháng và bón phân hợp lý; nếu phun thì phải phun sớm, ngay khi bệnh mới xuất hiện hoặc sau mưa bão.",
    actives: [
      { name: "Bismerthiazol", note: "Thuốc trừ vi khuẩn lưu dẫn, dùng nhiều trên bạc lá lúa." },
      { name: "Thiodiazole copper", note: "Gốc đồng hữu cơ, vừa diệt vi khuẩn vừa trừ nấm, ít gây cháy lá hơn đồng vô cơ." },
      { name: "Oxolinic acid", note: "FRAC 31 – ức chế vi khuẩn nhân lên." },
      { name: "Kasugamycin", note: "FRAC 24 – kháng sinh nông nghiệp, trừ được cả vi khuẩn và nấm đạo ôn." },
      { name: "Bronopol", note: "Chất diệt khuẩn tiếp xúc, thường phối hợp trong thuốc trị bệnh vi khuẩn." },
    ],
    timing: [
      "Phun ngay khi ruộng chớm có vết bệnh, hoặc phun phòng sau các đợt mưa bão, gió lớn ở vùng thường bị bệnh.",
      "Ruộng bệnh nặng phun nhắc lại sau 5–7 ngày theo nhãn; luân phiên hoạt chất.",
    ],
    productGroups: FUNGI,
    productAi: /bismerthiazol|thiodiazole|oxolinic|kasugamycin|bronopol/,
    productText: /bac la|chay bia la|vi khuan/,
    sources: [SRC.vienLua, SRC.corteva, SRC.danhMuc],
  },
  {
    slug: "dom-soc-vi-khuan",
    name: "Bệnh đốm sọc vi khuẩn",
    aka: "sọc trong, sọc lá vi khuẩn",
    kind: "Vi khuẩn",
    emoji: "📏",
    summary: "Sọc nhỏ trong mờ chạy giữa các gân lá, có giọt dịch vàng như trứng cá; thường đi chung với bạc lá.",
    pathogen:
      "Vi khuẩn Xanthomonas oryzae pv. oryzicola. Vi khuẩn vào lá qua khí khổng và vết thương, lây qua mưa gió, nước ruộng và hạt giống.",
    symptoms: [
      { part: "Trên lá", text: "Sọc nhỏ, hẹp, trong mờ như thấm nước, chạy song song giữa các gân lá; sọc có màu xanh đậm rồi chuyển vàng nâu." },
      { part: "Dịch vi khuẩn", text: "Trên sọc bệnh có nhiều giọt dịch nhỏ màu vàng, khô lại như trứng cá." },
      { part: "Bệnh nặng", text: "Nhiều sọc nối lại thành vệt lớn màu nâu, lá cháy khô từ chóp, dễ nhầm với bạc lá." },
    ],
    conditions: [
      "Mưa nhiều, gió mạnh, ẩm độ cao, nhiệt độ ấm 25–30°C.",
      "Bón thừa đạm, ruộng rậm; hạt giống nhiễm bệnh.",
    ],
    stages: "Từ đẻ nhánh đến làm đòng, trổ bông.",
    cultural: [
      "Dùng hạt giống sạch, giống ít nhiễm; xử lý hạt giống trước khi gieo.",
      "Bón cân đối, không thừa đạm, tăng kali; ngưng bón đạm khi bệnh xuất hiện.",
      "Không đi lại trong ruộng ướt; vệ sinh tàn dư, cỏ dại.",
    ],
    chemicalIntro:
      "Cách trị giống bệnh bạc lá: phun sớm khi chớm bệnh bằng thuốc trừ vi khuẩn để hạn chế lây lan, kết hợp bón kali.",
    actives: [
      { name: "Bismerthiazol", note: "Thuốc trừ vi khuẩn lưu dẫn." },
      { name: "Thiodiazole copper", note: "Gốc đồng hữu cơ, trừ vi khuẩn và nấm." },
      { name: "Oxolinic acid", note: "FRAC 31 – ức chế vi khuẩn nhân lên." },
      { name: "Kasugamycin", note: "FRAC 24 – kháng sinh nông nghiệp." },
    ],
    timing: ["Phun khi thấy sọc bệnh mới, nhất là sau mưa gió; nhắc lại sau 5–7 ngày nếu bệnh còn lan, theo nhãn."],
    productGroups: FUNGI,
    productAi: /bismerthiazol|thiodiazole|oxolinic|kasugamycin/,
    productText: /soc vi khuan|dom soc|soc trong|vi khuan/,
    sources: [SRC.tnauSocViKhuan, SRC.danhMuc],
  },
  {
    slug: "vang-la-chin-som",
    name: "Bệnh vàng lá chín sớm",
    aka: "vàng lá nấm, sọc đỏ lá",
    kind: "Nấm",
    emoji: "🍂",
    summary: "Lá vàng cháy từ chóp khi hạt còn xanh, ruộng vàng rực như đã chín; làm lúa lửng, giảm năng suất.",
    pathogen: "Nấm Gonatophragmium sp. Bệnh phổ biến ở ĐBSCL những năm gần đây, nhất là trên các giống nhiễm.",
    symptoms: [
      { part: "Trên lá", text: "Đốm nhỏ màu vàng cam, hình tròn hoặc bầu dục; từ đốm phát ra vệt sọc vàng hướng về chóp lá." },
      { part: "Bệnh nặng", text: "Các vệt nối lại làm lá vàng úa rồi cháy khô từ chóp xuống; cả ruộng ngả màu vàng như lúa chín dù hạt còn xanh." },
    ],
    conditions: [
      "Ẩm độ cao, mưa, sương nhiều, lá ướt lâu; ruộng rậm, có bóng râm, thiếu ánh sáng.",
      "Bón thừa đạm, mất cân đối, thiếu kali.",
      "Giống nhiễm; ruộng vụ trước đã có bệnh.",
    ],
    stages:
      "Thường xuất hiện từ khi lúa làm đòng – trổ đến trước thu hoạch. Bệnh xuất hiện càng sớm (lúc đòng – trổ) thì lá cháy càng nhiều, thiệt hại càng lớn; xuất hiện muộn sau trổ thì ảnh hưởng ít hơn.",
    cultural: [
      "Chọn giống ít nhiễm; bón phân cân đối, đủ kali, không bón thừa đạm.",
      "Sạ thưa vừa phải để ruộng thông thoáng; vệ sinh đồng ruộng sau thu hoạch.",
    ],
    chemicalIntro:
      "Cần phun phòng sớm để giữ bộ lá xanh nuôi hạt; khi lá đã vàng cháy nhiều thì phun không cứu lại được lá.",
    actives: [
      { name: "Propiconazole, Difenoconazole, Hexaconazole, Tebuconazole", note: "FRAC 3 (nhóm triazole) – lưu dẫn, phổ rộng, thường dùng dạng hỗn hợp 2 hoạt chất." },
      { name: "Azoxystrobin", note: "FRAC 11 – chặn hô hấp của nấm, giữ lá xanh lâu; thường phối hợp với difenoconazole." },
    ],
    timing: [
      "Ruộng giống nhiễm hoặc vụ trước có bệnh: phun phòng lúc lúa làm đòng – sắp trổ và nhắc lại khi trổ đều theo nhãn.",
      "Thấy đốm bệnh mới trên lá thì phun ngay, không chờ bệnh lan cả ruộng.",
    ],
    productGroups: FUNGI,
    productAi: /propiconazole|difenoconazole|hexaconazole|tebuconazole|azoxystrobin/,
    productText: /vang la/,
    sources: [SRC.corteva, SRC.danhMuc],
  },
  {
    slug: "dom-nau-tiem-lua",
    name: "Bệnh đốm nâu (tiêm lửa)",
    aka: "tiêm lửa, đốm nâu lá",
    kind: "Nấm",
    emoji: "🟤",
    summary: "Đốm nâu tròn như hạt mè trên lá và hạt; hay gặp trên đất phèn, đất nghèo, lúa thiếu kali.",
    pathogen:
      "Nấm Bipolaris oryzae (tên cũ Helminthosporium oryzae). Nấm lưu tồn trên hạt giống và rơm rạ; bệnh thường là dấu hiệu lúa yếu, thiếu dinh dưỡng.",
    symptoms: [
      { part: "Trên lá", text: "Đốm nhỏ tròn hoặc bầu dục cỡ hạt mè, màu nâu, tâm xám hoặc nâu nhạt, có quầng vàng bao quanh. Nhiều đốm làm lá vàng, khô." },
      { part: "Trên mạ", text: "Mạ có đốm nâu, lá vàng, cây yếu, có thể chết." },
      { part: "Trên hạt", text: "Đốm nâu đen trên vỏ trấu, là một tác nhân chính gây lem lép hạt." },
    ],
    conditions: [
      "Đất phèn, đất bạc màu, nghèo dinh dưỡng; thiếu kali, silic; ruộng bị ngộ độc hữu cơ, rễ đen.",
      "Ẩm độ cao, nhiệt độ ấm; ruộng khô hạn xen kẽ.",
      "Dùng hạt giống mang mầm bệnh.",
    ],
    stages: "Từ mạ đến chín; nặng ở giai đoạn đẻ nhánh và sau trổ.",
    cultural: [
      "Cải tạo đất: bón vôi trên đất phèn, bón đủ phân hữu cơ hoai, kali và silic.",
      "Xử lý rơm rạ kỹ trước khi xuống giống để tránh ngộ độc hữu cơ; giữ nước hợp lý.",
      "Dùng hạt giống sạch, xử lý hạt giống trước khi ngâm ủ.",
    ],
    chemicalIntro: "Bón phân cân đối là chính; khi bệnh nhiều trên lá hoặc giai đoạn trổ thì phun thêm thuốc trừ nấm.",
    actives: [
      { name: "Propiconazole, Difenoconazole, Hexaconazole, Tebuconazole", note: "FRAC 3 – lưu dẫn, phổ rộng, trừ tốt đốm nâu." },
      { name: "Iprodione", note: "FRAC 2 – trừ nấm tiếp xúc, dùng cả xử lý hạt giống." },
      { name: "Mancozeb", note: "FRAC M3 – trừ nấm tiếp xúc đa điểm, khó gây kháng thuốc; phun phòng." },
    ],
    timing: ["Phun khi bệnh xuất hiện nhiều trên lá; giai đoạn trổ phun phòng chung với lem lép hạt theo nhãn."],
    productGroups: FUNGI,
    productAi: /propiconazole|difenoconazole|hexaconazole|tebuconazole|iprodione|mancozeb/,
    productText: /dom nau|tiem lua/,
    sources: [SRC.tnauDomNau, SRC.danhMuc],
  },
  {
    slug: "thoi-be",
    name: "Bệnh thối bẹ",
    aka: "thối bẹ lá đòng",
    kind: "Nấm",
    emoji: "🫧",
    summary: "Bẹ lá đòng thối nâu làm bông trổ không thoát, hạt lép, đổi màu; hay đi kèm nhện gié.",
    pathogen:
      "Nấm Sarocladium oryzae. Nấm vào bẹ lá qua vết thương do nhện gié, sâu đục thân; lưu tồn trên hạt giống và rơm rạ.",
    symptoms: [
      { part: "Trên bẹ lá đòng", text: "Vết bệnh không đều, viền nâu sẫm, giữa màu xám nâu; vết lan rộng phủ cả bẹ lá đòng." },
      { part: "Trên bông", text: "Bông trổ không thoát hoặc chỉ trổ một phần (trổ nghẹn); bên trong bẹ có lớp tơ nấm trắng như bột." },
      { part: "Trên hạt", text: "Hạt lép, lửng, đổi màu nâu đỏ." },
    ],
    conditions: [
      "Ẩm độ cao, mưa nhiều lúc làm đòng – trổ.",
      "Ruộng rậm, bón thừa đạm; nhiều nhện gié, sâu đục thân tạo vết thương.",
    ],
    stages: "Từ khi lúa làm đòng đến trổ bông.",
    cultural: [
      "Bón cân đối, không thừa đạm, bón đủ kali; sạ thưa.",
      "Quản lý nhện gié, sâu đục thân từ giai đoạn làm đòng.",
      "Dùng hạt giống sạch; vệ sinh rơm rạ.",
    ],
    chemicalIntro: "Phun phòng ở giai đoạn đòng – trước trổ, kết hợp với lịch phun phòng lem lép hạt.",
    actives: [
      { name: "Propiconazole, Difenoconazole, Hexaconazole", note: "FRAC 3 – lưu dẫn, trừ nấm thối bẹ và các nấm gây lem lép." },
      { name: "Azoxystrobin", note: "FRAC 11 – thường phối hợp với difenoconazole." },
      { name: "Prochloraz", note: "FRAC 3 (imidazole) – trừ nấm phổ rộng, dùng cả xử lý hạt giống." },
    ],
    timing: ["Phun khi lúa có đòng to (trước trổ khoảng 5–7 ngày) và khi lúa trổ đều, theo nhãn."],
    productGroups: FUNGI,
    productAi: /propiconazole|difenoconazole|hexaconazole|azoxystrobin|prochloraz/,
    productText: /thoi be/,
    sources: [SRC.tnauThoiBe, SRC.danhMuc],
  },
  {
    slug: "lua-von",
    name: "Bệnh lúa von",
    aka: "lúa đực, lúa ma, mạ đực",
    kind: "Nấm",
    emoji: "📈",
    summary: "Cây lúa cao vống, lá vàng mảnh rồi chết; lây chủ yếu qua hạt giống nên phòng bằng xử lý giống.",
    pathogen:
      "Nấm Fusarium fujikuroi (Gibberella fujikuroi). Nấm tiết chất kích thích làm cây vươn cao bất thường. Nguồn bệnh chủ yếu nằm trên hạt giống.",
    symptoms: [
      { part: "Trên mạ, lúa non", text: "Cây cao vống hơn hẳn cây khác, lá hẹp, xanh nhạt hoặc vàng, đẻ nhánh ít." },
      { part: "Trên thân", text: "Đốt thân dưới mọc rễ phụ; gốc có lớp nấm màu trắng hồng." },
      { part: "Giai đoạn sau", text: "Cây bệnh thường chết trước khi trổ; nếu trổ được thì bông nhỏ, hạt lép." },
    ],
    conditions: [
      "Dùng hạt giống tự để, lấy từ ruộng có bệnh, không xử lý giống.",
      "Nhiệt độ ấm; bón nhiều đạm.",
    ],
    stages: "Thấy rõ từ giai đoạn mạ đến đẻ nhánh; có thể kéo dài tới trổ.",
    cultural: [
      "Dùng hạt giống xác nhận, không lấy giống từ ruộng có lúa von.",
      "Xử lý hạt giống trước khi ngâm ủ: ngâm nước nóng khoảng 54°C (pha \"3 sôi 2 lạnh\") theo hướng dẫn của cơ quan BVTV địa phương, hoặc dùng thuốc xử lý giống có đăng ký trên lúa.",
      "Nhổ bỏ cây bệnh sớm, mang ra khỏi ruộng tiêu hủy để không phát tán bào tử sang bông.",
    ],
    chemicalIntro:
      "Lúa von phòng hiệu quả nhất bằng xử lý hạt giống; phun thuốc trên ruộng khi cây đã cao vống thì không cứu được cây bệnh.",
    actives: [
      { name: "Prochloraz", note: "FRAC 3 (imidazole) – ngâm hoặc trộn hạt giống trừ nấm Fusarium." },
      { name: "Fludioxonil", note: "FRAC 12 – thuốc xử lý hạt giống, bảo vệ hạt và mạ khỏi nấm." },
    ],
    timing: [
      "Ngâm hoặc trộn hạt giống với thuốc xử lý giống có đăng ký trên lúa, đúng thời gian và nồng độ ghi trên nhãn, trước khi ủ.",
    ],
    productGroups: [...FUNGI, "Thuốc xử lý giống"],
    productAi: /prochloraz|fludioxonil/,
    productText: /lua von|xu ly giong|xu ly hat/,
    sources: [SRC.tnauLuaVon, SRC.danhMuc],
  },
  {
    slug: "thoi-than",
    name: "Bệnh thối thân (thối gốc)",
    aka: "thối gốc, thối thân do nấm",
    kind: "Nấm",
    emoji: "🪵",
    summary: "Gốc thân thâm đen, mục rỗng làm cây đổ ngã giai đoạn cuối; nặng ở ruộng ngập sâu, thừa đạm, thiếu kali.",
    pathogen:
      "Nấm Sclerotium oryzae (giai đoạn hữu tính Magnaporthe salvinii). Nấm tạo hạch đen rất nhỏ, tồn tại lâu trong đất và gốc rạ.",
    symptoms: [
      { part: "Trên bẹ ngoài sát mặt nước", text: "Vết nhỏ màu đen, hình chữ nhật hoặc bất định, lan dần vào bên trong." },
      { part: "Trong thân", text: "Thân bị thối mục, rỗng; chẻ thân thấy tơ nấm xám và nhiều hạch đen li ti như hạt bụi." },
      { part: "Toàn cây", text: "Cây yếu, dễ đổ ngã; hạt lép lửng nhiều." },
    ],
    conditions: [
      "Ruộng ngập nước sâu kéo dài; đất nhiều hạch nấm từ vụ trước.",
      "Bón thừa đạm, thiếu kali; vết thương do sâu đục thân, rầy.",
    ],
    stages: "Từ khi lúa làm đòng đến chín, nặng nhất ở giai đoạn cuối vụ.",
    cultural: [
      "Xử lý gốc rạ sau thu hoạch, cày vùi hoặc dùng chế phẩm phân hủy rơm rạ.",
      "Giữ mực nước hợp lý, rút nước phơi ruộng khi bệnh xuất hiện.",
      "Bón cân đối, tăng kali, không bón thừa đạm; quản lý sâu đục thân.",
    ],
    chemicalIntro: "Chủ yếu phòng bằng canh tác; khi bệnh xuất hiện có thể phun thuốc trừ nấm lưu dẫn vào phần gốc.",
    actives: [
      { name: "Hexaconazole, Propiconazole, Difenoconazole", note: "FRAC 3 – lưu dẫn, trừ nhiều loại nấm hại gốc, bẹ." },
      { name: "Validamycin", note: "Kháng sinh nông nghiệp – được ghi nhận có hiệu quả trên nấm thối thân; chọn sản phẩm có đăng ký trên lúa." },
      { name: "Azoxystrobin", note: "FRAC 11 – phun khi lúa bắt đầu trổ, có thể phối hợp với propiconazole." },
    ],
    timing: ["Phun kỹ vào gốc khi thấy vết bệnh ở bẹ ngoài, theo nhãn; chọn sản phẩm có đăng ký trên lúa."],
    productGroups: FUNGI,
    productAi: /hexaconazole|propiconazole|difenoconazole|validamycin|azoxystrobin/,
    productText: /thoi than|thoi goc/,
    sources: [SRC.ucIpmThoiThan, SRC.tnauThoiThan, SRC.danhMuc],
  },
  {
    slug: "hoa-cuc",
    name: "Bệnh hoa cúc (than vàng)",
    aka: "than vàng, cúc lúa",
    kind: "Nấm",
    emoji: "🟡",
    summary: "Hạt lúa biến thành cục nấm vàng rồi xanh đen; nhiễm từ lúc làm đòng nên phải phun phòng trước trổ.",
    pathogen:
      "Nấm Ustilaginoidea virens. Nấm xâm nhiễm vào hoa lúa từ giai đoạn làm đòng – trổ; khi thấy triệu chứng thì đã muộn.",
    symptoms: [
      { part: "Trên hạt", text: "Một số hạt trên bông biến thành cục nấm tròn, lúc đầu màu vàng cam, về sau chuyển xanh đen, bên ngoài là lớp bột bào tử." },
      { part: "Trên bông", text: "Bông có nhiều hạt bệnh thì hạt xung quanh lép, lúa bị giảm giá do lẫn bào tử nấm." },
    ],
    conditions: [
      "Mưa nhiều, ẩm độ cao lúc lúa làm đòng – trổ.",
      "Bón thừa đạm, ruộng rậm; giống nhiễm.",
    ],
    stages: "Nhiễm từ giai đoạn làm đòng – trổ; triệu chứng thấy rõ khi lúa ngậm sữa – chín.",
    cultural: [
      "Bón cân đối, không bón thừa đạm giai đoạn đòng; sạ thưa.",
      "Không giữ hạt giống từ ruộng bệnh; vệ sinh đồng ruộng.",
    ],
    chemicalIntro: "Thuốc chỉ có hiệu quả khi phun phòng trước trổ; khi đã thấy hạt hoa cúc thì phun không còn tác dụng.",
    actives: [
      { name: "Propiconazole, Difenoconazole, Hexaconazole, Tebuconazole", note: "FRAC 3 – lưu dẫn, phòng nấm xâm nhiễm vào bông." },
      { name: "Azoxystrobin", note: "FRAC 11 – thường phối hợp với difenoconazole hoặc tebuconazole." },
    ],
    timing: ["Phun phòng khi lúa có đòng to, trước trổ khoảng 5–7 ngày; vùng thường bị bệnh phun thêm khi lúa trổ lác đác, theo nhãn."],
    productGroups: FUNGI,
    productAi: /propiconazole|difenoconazole|hexaconazole|tebuconazole|azoxystrobin/,
    productText: /hoa cuc|than vang/,
    sources: [SRC.baoTroSach, SRC.danhMuc],
  },
  {
    slug: "vang-lun-lun-xoan-la",
    name: "Bệnh vàng lùn – lùn xoắn lá",
    aka: "virus do rầy nâu truyền",
    kind: "Virus",
    emoji: "🦗",
    summary: "Lúa lùn, lá vàng cam hoặc xoắn, không trổ được; do virus rầy nâu truyền, không có thuốc chữa, phải trị rầy.",
    pathogen:
      "Virus lúa cỏ (RGSV) gây vàng lùn và virus lùn xoắn lá (RRSV), thường nhiễm chung. Virus do rầy nâu (Nilaparvata lugens) chích hút truyền từ cây bệnh sang cây khỏe.",
    symptoms: [
      { part: "Vàng lùn", text: "Cây lùn, lá vàng tới vàng cam từ chóp lá, chồi xòe rộng, đẻ nhánh kém; có thể có vệt nâu gỉ sắt trên lá." },
      { part: "Lùn xoắn lá", text: "Cây lùn, lá xanh đậm, ngắn, mép lá rách và xoắn lại; gân lá có thể sưng u." },
      { part: "Hậu quả", text: "Cây bệnh trổ ít hoặc không trổ, bông nhỏ, hạt lép." },
    ],
    conditions: [
      "Mật độ rầy nâu cao, nhất là rầy di trú mang virus.",
      "Gieo sạ không đồng loạt, sạ dày, bón nhiều đạm; lúa non dưới 20 ngày dễ nhiễm.",
      "Phun thuốc trừ sâu bừa bãi giai đoạn đầu làm chết thiên địch, rầy bộc phát.",
    ],
    stages: "Lúa nhiễm từ mạ đến đẻ nhánh; lúa dưới 20 ngày tuổi rất dễ nhiễm virus.",
    damage: "Ruộng nhiễm nặng có thể mất trắng; vụ khô năm 1997 ở ĐBSCL có ruộng bón nhiều đạm tỷ lệ bệnh lên tới 50%.",
    cultural: [
      "Gieo sạ đồng loạt, né rầy theo lịch xuống giống của địa phương và đèn bẫy rầy.",
      "Dùng giống chống chịu rầy nâu; không sạ dày, không bón thừa đạm.",
      "Nhổ bỏ, vùi sâu cây bệnh ngay khi phát hiện để giảm nguồn bệnh.",
      "Không phun thuốc trừ sâu sớm trong 40 ngày đầu khi chưa cần, để bảo vệ thiên địch của rầy.",
    ],
    chemicalIntro:
      "Bệnh virus không có thuốc chữa. Chỉ phòng bằng cách quản lý rầy nâu: phun thuốc trừ rầy khi mật độ rầy cao và lúc rầy non (rầy cám) nở rộ, phun sát gốc lúa.",
    actives: [
      { name: "Pymetrozine", note: "IRAC 9B – làm rầy ngưng chích hút ngay, ít hại thiên địch." },
      { name: "Buprofezin", note: "IRAC 16 – ức chế lột xác, diệt rầy non, kéo dài hiệu lực." },
      { name: "Dinotefuran, Nitenpyram", note: "IRAC 4A – lưu dẫn, hạ rầy nhanh." },
      { name: "Triflumezopyrim", note: "IRAC 4E – thế hệ mới, đặc trị rầy nâu, an toàn thiên địch." },
    ],
    timing: [
      "Thăm đồng thường xuyên; phun khi rầy cám nở rộ và mật độ rầy vượt ngưỡng địa phương khuyến cáo, phun sát gốc lúa, rẽ hàng nếu ruộng rậm.",
      "Luân phiên hoạt chất khác nhóm để rầy khỏi kháng thuốc.",
    ],
    productGroups: ["Thuốc Trừ Sâu"],
    productAi: /pymetrozine|buprofezin|dinotefuran|nitenpyram|triflumezopyrim/,
    productText: /ray nau|ray/,
    sources: [SRC.vienLuaVangLun, SRC.danhMuc],
  },
];

/** Hoạt chất không gợi ý sản phẩm: đã loại khỏi danh mục được phép, hoặc kháng sinh dùng trong y tế. */
export const EXCLUDED_AI = /carbendazim|benomyl|thiophanate|streptomycin|gentamicin|oxytetracycline|tetracycline/;

export function getRiceDisease(slug: string): RiceDisease | undefined {
  return RICE_DISEASES.find((d) => d.slug === slug);
}
