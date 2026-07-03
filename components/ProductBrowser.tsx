"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/notion/types";
import ProductCard from "./ProductCard";

function unique(values: string[]): string[] {
  return Array.from(new Set(values)).sort();
}

export default function ProductBrowser({
  products,
  initialQuery = "",
}: {
  products: Product[];
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [crop, setCrop] = useState("");
  const [productType, setProductType] = useState("");

  const crops = useMemo(() => unique(products.flatMap((p) => p.crops)), [products]);
  const productTypes = useMemo(
    () => unique(products.map((p) => p.productType).filter((t): t is string => Boolean(t))),
    [products]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((product) => {
      if (crop && !product.crops.includes(crop)) return false;
      if (productType && product.productType !== productType) return false;
      if (!q) return true;
      const haystack = [
        product.name,
        product.usage,
        ...product.detailTypes,
        ...product.crops,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [products, query, crop, productType]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-3">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm theo tên sản phẩm, đối tượng phòng trừ..."
          className="min-w-[240px] flex-1 rounded-md border border-stone-300 px-3 py-2 text-sm focus:border-green-600 focus:outline-none"
        />
        <select
          value={crop}
          onChange={(e) => setCrop(e.target.value)}
          className="rounded-md border border-stone-300 px-3 py-2 text-sm"
        >
          <option value="">Tất cả cây trồng</option>
          {crops.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={productType}
          onChange={(e) => setProductType(e.target.value)}
          className="rounded-md border border-stone-300 px-3 py-2 text-sm"
        >
          <option value="">Tất cả loại thuốc</option>
          {productTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <p className="mb-4 text-sm text-stone-500">{filtered.length} sản phẩm</p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
