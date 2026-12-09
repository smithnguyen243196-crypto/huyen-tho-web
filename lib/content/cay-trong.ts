/** Nhóm cây trồng cho trang Kiến thức cây trồng. slug khớp lib/crops.ts */
export const CROP_GROUPS = [
  {
    name: "Cây lương thực",
    icon: "🌾",
    crops: [{ slug: "lua", label: "Lúa", emoji: "🌾", bg: "from-amber-100 to-lime-100" }],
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
