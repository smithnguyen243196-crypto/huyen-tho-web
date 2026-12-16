/** Nhóm cây trồng cho trang Kiến thức cây trồng. slug khớp lib/crops.ts */
export type CropTopic = { href: string; label: string; note: string; emoji: string; bg: string };

export const CROP_GROUPS: {
  name: string;
  icon: string;
  crops: { slug: string; label: string; emoji: string; bg: string }[];
  topics?: CropTopic[];
}[] = [
  {
    name: "Cây lương thực",
    icon: "🌾",
    crops: [{ slug: "lua", label: "Lúa", emoji: "🌾", bg: "from-amber-100 to-lime-100" }],
    topics: [
      { href: "/kien-thuc-cay-trong/lua/benh-hai", label: "Bệnh hại trên lúa", note: "12 bệnh thường gặp: nhận biết và phòng trừ", emoji: "🍂", bg: "from-orange-100 to-amber-100" },
    ],
  },
  {
    name: "Cây ăn trái",
    icon: "🌳",
    crops: [
      { slug: "sau-rieng", label: "Sầu riêng", emoji: "🌳", bg: "from-lime-100 to-brand-100" },
      { slug: "xoai", label: "Xoài", emoji: "🥭", bg: "from-yellow-100 to-orange-100" },
    ],
  },
];
