"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/lib/notion/types";
import { categoryIcon, categoryLabel, categoryOf, sortCategories } from "@/lib/categories";
import ProductCard from "./ProductCard";
import { CROP_ORDER, SUBTYPE_ORDER } from "@/lib/subcategories";

const NO_COMPANY = "Công ty khác";
type GroupBy = "company" | "type" | "none";

function unique(values: string[]): string[] {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b, "vi"));
}

function normalize(s: string): string {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
}

const selectClass =
  "shrink-0 rounded-full border border-stone-200 bg-white px-3 py-2 text-[13px] text-stone-700 focus:border-brand-400 focus:outline-none sm:px-4 sm:py-2.5 sm:text-sm";

export default function ProductBrowser({
  products,
  initialQuery = "",
  initialCategory = "",
  defaultGroup = "type",
  hideCompanyFilter = false,
}: {
  products: Product[];
  initialQuery?: string;
  initialCategory?: string;
  defaultGroup?: GroupBy;
  hideCompanyFilter?: boolean;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [crop, setCrop] = useState("");
  const [productType, setProductType] = useState(initialCategory);
  const [subType, setSubType] = useState("");
  const [cropType, setCropType] = useState("");
  const [company, setCompany] = useState("");

  function pickType(t: string) {
    setProductType(t);
    setSubType("");
    setCropType("");
  }

  // Tab con của nhóm đang chọn (chỉ hiện tab có sản phẩm), kèm số lượng.
  const inType = useMemo(
    () => (productType ? products.filter((p) => categoryOf(p.productType) === productType) : []),
    [products, productType]
  );
  const subTabs = useMemo(() => {
    const order = SUBTYPE_ORDER[productType] ?? [];
    return order
      .map((name) => ({ name, count: inType.filter((p) => p.subTypes.includes(name) && (!cropType || p.cropTypes.includes(cropType))).length }))
      .filter((t) => t.count > 0);
  }, [inType, productType, cropType]);
  const cropTabs = useMemo(() => {
    if (productType !== "Phân Bón") return [];
    return CROP_ORDER.map((name) => ({ name, count: inType.filter((p) => p.cropTypes.includes(name)).length })).filter((t) => t.count > 0);
  }, [inType, productType]);
  const [groupBy, setGroupBy] = useState<GroupBy>(defaultGroup);

  const crops = useMemo(() => unique(products.flatMap((p) => p.crops)), [products]);
  const productTypes = useMemo(() => sortCategories(unique(products.map((p) => categoryOf(p.productType)))), [products]);
  const companies = useMemo(
    () => unique(products.map((p) => p.distributor ?? NO_COMPANY)),
    [products]
  );

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return products.filter((product) => {
      if (crop && !product.crops.includes(crop)) return false;
      if (productType && categoryOf(product.productType) !== productType) return false;
      if (subType && !product.subTypes.includes(subType)) return false;
      if (cropType && !product.cropTypes.includes(cropType)) return false;
      if (company && (product.distributor ?? NO_COMPANY) !== company) return false;
      if (!q) return true;
      const haystack = normalize(
        [product.name, product.usage, product.shortDesc, product.activeIngredient, product.distributor ?? "", product.code ?? "", ...product.detailTypes].join(" ")
      );
      return haystack.includes(q);
    });
  }, [products, query, crop, productType, subType, cropType, company]);

  const groups = useMemo(() => {
    if (groupBy === "none") return [{ name: "", items: filtered }];
    const map = new Map<string, Product[]>();
    for (const p of filtered) {
      const key = groupBy === "company" ? p.distributor ?? NO_COMPANY : categoryOf(p.productType);
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(p);
    }
    const order =
      groupBy === "type"
        ? sortCategories(Array.from(map.keys()))
        : Array.from(map.keys()).sort((a, b) => (a === NO_COMPANY ? 1 : b === NO_COMPANY ? -1 : a.localeCompare(b, "vi")));
    return order
      .map((name) => [name, map.get(name)!] as const)
      .map(([name, items]) => ({ name, items }));
  }, [filtered, groupBy]);

  return (
    <div>
      {/* Danh mục theo loại thuốc */}
      <div className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto sm:mb-8 sm:gap-3 px-4 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
        {["", ...productTypes].map((t) => {
          const active = productType === t;
          return (
            <button
              key={t || "all"}
              type="button"
              onClick={() => pickType(t)}
              className={`flex w-20 shrink-0 flex-col items-center gap-1.5 rounded-2xl p-2.5 sm:w-24 sm:gap-2 sm:p-3 text-center text-xs font-medium transition ${
                active ? "bg-brand-600 text-white shadow-lg shadow-brand-900/10" : "bg-white text-stone-700 ring-1 ring-stone-200 hover:ring-brand-300"
              }`}
            >
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl sm:h-12 sm:w-12 sm:text-2xl ${active ? "bg-white/15" : "bg-brand-50"}`}>
                {t ? categoryIcon(t) : "✳️"}
              </span>
              <span className="leading-tight">{t ? categoryLabel(t) : "Tất cả"}</span>
            </button>
          );
        })}
      </div>

      {/* Tab con của nhóm đang chọn */}
      {(cropTabs.length > 0 || subTabs.length > 1) && (
        <div className="mb-6 space-y-3 rounded-2xl bg-white p-3 ring-1 ring-stone-200/70 sm:p-4">
          {cropTabs.length > 0 && (
            <SubTabs label="Cây trồng" tabs={cropTabs} value={cropType} onChange={(v) => { setCropType(v); setSubType(""); }} />
          )}
          {subTabs.length > 1 && (
            <SubTabs
              label={productType === "Phân Bón" ? "Công dụng" : productType === "Thuốc Trừ Bệnh" ? "Theo bệnh" : productType === "Thuốc Trừ Sâu" ? "Theo đối tượng" : "Phân loại"}
              tabs={subTabs}
              value={subType}
              onChange={setSubType}
            />
          )}
        </div>
      )}

      {/* Bộ lọc */}
      <div className="mb-8 sm:sticky sm:top-[65px] sm:z-30 sm:rounded-2xl sm:border sm:border-stone-200/70 sm:bg-[#f6f5f1]/90 sm:px-4 sm:py-3 sm:backdrop-blur">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm tên thuốc, bệnh, sâu hại..."
            className="min-w-0 flex-1 basis-full rounded-full border border-stone-200 bg-white px-4 py-2.5 text-base focus:border-brand-400 focus:outline-none sm:basis-60 sm:text-sm"
          />
          <div className="no-scrollbar -mx-4 flex w-[calc(100%+2rem)] gap-2 overflow-x-auto px-4 sm:mx-0 sm:w-auto sm:overflow-visible sm:px-0">
          {!hideCompanyFilter && (
          <select value={company} onChange={(e) => setCompany(e.target.value)} className={selectClass} aria-label="Công ty">
            <option value="">Tất cả công ty</option>
            {companies.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          )}
          {crops.length > 0 && (
          <select value={crop} onChange={(e) => setCrop(e.target.value)} className={selectClass} aria-label="Cây trồng">
            <option value="">Tất cả cây trồng</option>
            {crops.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          )}
          <select value={groupBy} onChange={(e) => setGroupBy(e.target.value as GroupBy)} className={selectClass} aria-label="Sắp xếp">
            <option value="type">Xếp theo công dụng</option>
            {!hideCompanyFilter && <option value="company">Xếp theo công ty</option>}
            <option value="none">Xếp theo tên A-Z</option>
          </select>
          </div>
          <span className="ml-auto text-sm text-stone-500">{filtered.length} sản phẩm</span>
        </div>
      </div>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-stone-500">Không tìm thấy sản phẩm phù hợp. Bà con thử từ khóa khác nhé.</p>
      )}

      <div className="space-y-12">
        {groups.map((group) => (
          <section key={group.name || "all"}>
            {group.name && (
              <div className="mb-4 flex items-baseline gap-3">
                <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-stone-900">
                  {groupBy === "type" && <span className="text-2xl">{categoryIcon(group.name)}</span>}
                  {group.name}
                </h2>
                <span className="text-sm text-stone-400">{group.items.length} sản phẩm</span>
              </div>
            )}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
              {(groupBy === "none" ? [...group.items].sort((x, y) => x.name.localeCompare(y.name, "vi")) : group.items).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function SubTabs({
  label,
  tabs,
  value,
  onChange,
}: {
  label: string;
  tabs: { name: string; count: number }[];
  value: string;
  onChange: (v: string) => void;
}) {
  const chip = (active: boolean) =>
    `shrink-0 rounded-full px-3 py-1.5 text-[13px] font-medium transition ${
      active ? "bg-brand-600 text-white" : "bg-stone-100 text-stone-700 hover:bg-brand-50 hover:text-brand-700"
    }`;
  return (
    <div className="flex items-center gap-2">
      <span className="w-20 shrink-0 text-xs font-semibold uppercase tracking-wide text-stone-400 sm:w-24">{label}</span>
      <div className="no-scrollbar flex gap-2 overflow-x-auto sm:flex-wrap">
        <button type="button" onClick={() => onChange("")} className={chip(!value)}>
          Tất cả
        </button>
        {tabs.map((t) => (
          <button key={t.name} type="button" onClick={() => onChange(t.name)} className={chip(value === t.name)}>
            {t.name} <span className="opacity-60">{t.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
