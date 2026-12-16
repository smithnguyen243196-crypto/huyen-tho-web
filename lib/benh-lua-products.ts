import type { Product } from "@/lib/notion/types";
import { EXCLUDED_AI, type RiceDisease } from "@/lib/content/benh-lua";

function norm(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

/**
 * Sản phẩm trên web có hoạt chất phù hợp với bệnh: đúng nhóm thuốc, có hoạt chất trong danh sách,
 * không chứa hoạt chất bị loại. Sản phẩm ghi rõ tên bệnh / dùng trên lúa xếp lên trước.
 */
export function productsForDisease(products: Product[], d: RiceDisease, limit = 8): Product[] {
  const groups = new Set(d.productGroups.map((g) => g.toLowerCase()));
  return products
    .map((p) => {
      const ai = norm(p.activeIngredient);
      if (!ai || !p.productType || !groups.has(p.productType.toLowerCase())) return null;
      if (!d.productAi.test(ai) || EXCLUDED_AI.test(ai)) return null;
      const text = norm(`${p.name} ${p.usage} ${p.shortDesc} ${p.crops.join(" ")}`);
      let score = 0;
      if (d.productText?.test(text)) score += 2;
      if (/\blua\b/.test(text)) score += 1;
      return { p, score };
    })
    .filter((x): x is { p: Product; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}
