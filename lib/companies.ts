import type { Product } from "./notion/types";
import { slugify } from "./slug";

export type Company = { name: string; slug: string; count: number; logo: string | null };

/**
 * Logo công ty (lấy từ thư mục "Logo CTY" của anh Smith hoặc web chính thức của hãng): file ở public/logos/<slug>.png,
 * slug là tên "Thương hiệu" trong Notion bỏ dấu. Thêm công ty mới: chép file rồi thêm 1 dòng.
 */
const LOGOS: Record<string, string> = {
  "a-chau": "/logos/a-chau.png",
  adc: "/logos/adc.png",
  agrijapan: "/logos/agrijapan.png",
  agrotech: "/logos/agrotech.png",
  "an-phat-nong": "/logos/an-phat-nong.png",
  bayer: "/logos/bayer.svg",
  biocrop: "/logos/biocrop.png",
  corteva: "/logos/corteva.png",
  "euro-tech": "/logos/euro-tech.png",
  "hop-tri": "/logos/hop-tri.png",
  ifarm: "/logos/ifarm.png",
  "loc-troi": "/logos/loc-troi.png",
  "sumitomo-chemical": "/logos/sumitomo-chemical.png",
  "tan-hung": "/logos/tan-hung.png",
  "au-my": "/logos/au-my.png",
  basf: "/logos/basf.svg",
  fmc: "/logos/fmc.svg",
  "hoa-nong-thuy-sy": "/logos/hoa-nong-thuy-sy.png",
  "sai-gon-spc": "/logos/sai-gon-spc.png",
  symbio: "/logos/symbio.png",
  syngenta: "/logos/syngenta.svg",
  "tan-thanh": "/logos/tan-thanh.png",
  "tri-viet": "/logos/tri-viet.png",
};

export function companiesFrom(products: Product[]): Company[] {
  const map = new Map<string, number>();
  for (const p of products) if (p.distributor) map.set(p.distributor, (map.get(p.distributor) ?? 0) + 1);
  return Array.from(map.entries())
    .map(([name, count]) => {
      const slug = slugify(name);
      return { name, slug, count, logo: LOGOS[slug] ?? null };
    })
    // Công ty có logo lên trước, rồi công ty nhiều sản phẩm.
    .sort((a, b) => Number(!!b.logo) - Number(!!a.logo) || b.count - a.count || a.name.localeCompare(b.name, "vi"));
}

export function initials(name: string): string {
  const words = name.replace(/^(cty|công ty|cong ty)\s+/i, "").split(/\s+/).filter(Boolean);
  return (words.length > 1 ? words.slice(0, 2).map((w) => w[0]).join("") : (words[0] ?? "?").slice(0, 3)).toUpperCase();
}
