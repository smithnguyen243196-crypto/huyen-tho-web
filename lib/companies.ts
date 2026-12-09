import type { Product } from "./notion/types";
import { slugify } from "./slug";

export type Company = { name: string; slug: string; count: number; logo: string | null };

/**
 * Logo công ty: đặt file vào public/logos/<slug>.png (vd: public/logos/syngenta.png)
 * rồi thêm slug vào danh sách dưới đây.
 */
const LOGOS: Record<string, string> = {};

export function companiesFrom(products: Product[]): Company[] {
  const map = new Map<string, number>();
  for (const p of products) if (p.distributor) map.set(p.distributor, (map.get(p.distributor) ?? 0) + 1);
  return Array.from(map.entries())
    .map(([name, count]) => {
      const slug = slugify(name);
      return { name, slug, count, logo: LOGOS[slug] ?? null };
    })
    .sort((a, b) => a.name.localeCompare(b.name, "vi"));
}

export function initials(name: string): string {
  const words = name.replace(/^(cty|công ty|cong ty)\s+/i, "").split(/\s+/).filter(Boolean);
  return (words.length > 1 ? words.slice(0, 2).map((w) => w[0]).join("") : (words[0] ?? "?").slice(0, 3)).toUpperCase();
}
