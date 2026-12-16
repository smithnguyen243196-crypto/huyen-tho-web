import type { Product } from "./notion/types";

/** Dữ liệu gửi xuống trình duyệt cho thẻ sản phẩm: bỏ giá, rút gọn các trường dài. */
export function toCard(p: Product): Product {
  return {
    ...p,
    price: null,
    usage: p.usage.slice(0, 200),
    shortDesc: p.shortDesc.slice(0, 200),
    strengths: "",
    techNotes: "",
  };
}
