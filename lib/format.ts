export function formatPrice(price: number | null): string {
  if (price === null) return "Liên hệ";
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(price);
}

const PRODUCT_TYPE_COLORS: Record<string, string> = {
  "Thuốc Trừ Ốc": "bg-orange-50 text-orange-700 ring-orange-200",
  "Thuốc Trừ Cỏ": "bg-amber-50 text-amber-700 ring-amber-200",
  "Thuốc Trừ Sâu": "bg-rose-50 text-rose-700 ring-rose-200",
  "Thuốc Trừ Bệnh": "bg-sky-50 text-sky-700 ring-sky-200",
  "Dinh Dưỡng": "bg-brand-50 text-brand-700 ring-brand-200",
  "Điều Hòa Sinh Trưởng": "bg-violet-50 text-violet-700 ring-violet-200",
  "Phân Bón": "bg-lime-50 text-lime-700 ring-lime-200",
}


export function productTypeColor(type: string | null): string {
  if (!type) return "bg-stone-50 text-stone-600 ring-stone-200";
  return PRODUCT_TYPE_COLORS[type] ?? "bg-stone-50 text-stone-600 ring-stone-200";
}
