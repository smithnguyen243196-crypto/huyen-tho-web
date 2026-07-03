export function formatPrice(price: number | null): string {
  if (price === null) return "Liên hệ";
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(price);
}

const PRODUCT_TYPE_COLORS: Record<string, string> = {
  "Thuốc Bệnh": "bg-blue-100 text-blue-800",
  "Thuốc Sâu/Rầy/Nhện": "bg-red-100 text-red-800",
  "Thuốc Cỏ": "bg-yellow-100 text-yellow-800",
  "Thuốc Dưỡng": "bg-green-100 text-green-800",
  "Thuốc Khác": "bg-stone-100 text-stone-800",
};

export function productTypeColor(type: string | null): string {
  if (!type) return "bg-stone-100 text-stone-800";
  return PRODUCT_TYPE_COLORS[type] ?? "bg-stone-100 text-stone-800";
}
