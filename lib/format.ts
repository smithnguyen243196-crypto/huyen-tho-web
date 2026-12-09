export function formatPrice(price: number | null): string {
  if (price === null) return "Liên hệ";
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(price);
}

const PRODUCT_TYPE_COLORS: Record<string, string> = {
  "Thuốc Bệnh": "bg-sky-50 text-sky-700 ring-sky-200",
  "Thuốc Sâu/Rầy/Nhện": "bg-rose-50 text-rose-700 ring-rose-200",
  "Thuốc Cỏ": "bg-amber-50 text-amber-700 ring-amber-200",
  "Thuốc Dưỡng": "bg-brand-50 text-brand-700 ring-brand-200",
  "Thuốc Khác": "bg-stone-50 text-stone-600 ring-stone-200",
};

export const PRODUCT_TYPE_ICONS: Record<string, string> = {
  "Thuốc Bệnh": "🍂",
  "Thuốc Sâu/Rầy/Nhện": "🐛",
  "Thuốc Cỏ": "🌿",
  "Thuốc Dưỡng": "🌱",
  "Thuốc Khác": "🧴",
};

export function productTypeColor(type: string | null): string {
  if (!type) return "bg-stone-50 text-stone-600 ring-stone-200";
  return PRODUCT_TYPE_COLORS[type] ?? "bg-stone-50 text-stone-600 ring-stone-200";
}
