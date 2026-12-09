import { slugify } from "./slug";

/** Nhóm công dụng, theo thứ tự hiển thị. Giá trị khớp cột "Loại Thuốc" trong Notion. */
export const CATEGORY_ORDER = [
  "Thuốc Trừ Ốc",
  "Thuốc Cỏ",
  "Thuốc Sâu/Rầy/Nhện",
  "Thuốc Bệnh",
  "Thuốc Dưỡng",
  "Phân Bón",
  "Thuốc Khác",
];

export const CATEGORY_ICONS: Record<string, string> = {
  "Thuốc Trừ Ốc": "🐌",
  "Thuốc Cỏ": "🌿",
  "Thuốc Sâu/Rầy/Nhện": "🐛",
  "Thuốc Bệnh": "🍂",
  "Thuốc Dưỡng": "🌱",
  "Phân Bón": "🧺",
  "Thuốc Khác": "🧴",
};

export const OTHER_CATEGORY = "Khác";

export function categoryOf(productType: string | null): string {
  return productType ?? OTHER_CATEGORY;
}

export function categoryLabel(cat: string): string {
  return cat.replace(/^Thuốc /, "").replace(/^Trừ /, "Trừ ");
}

export function categoryIcon(cat: string): string {
  const found = Object.entries(CATEGORY_ICONS).find(([k]) => k.toLowerCase() === cat.toLowerCase());
  return found?.[1] ?? "🧴";
}

export function sortCategories(cats: string[]): string[] {
  const rank = (c: string) => {
    const i = CATEGORY_ORDER.findIndex((x) => x.toLowerCase() === c.toLowerCase());
    return i === -1 ? CATEGORY_ORDER.length - 0.5 : i;
  };
  return [...cats].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b, "vi"));
}

export const categorySlug = (cat: string) => slugify(cat);
