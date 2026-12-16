"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type AdminRow = {
  id: string;
  name: string;
  brand: string;
  code: string;
  image: string | null;
  status: string;
};

function normalize(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
}

export default function ProductTable({ rows }: { rows: AdminRow[] }) {
  const [q, setQ] = useState("");
  const [brand, setBrand] = useState("");
  const [onlyNoImage, setOnlyNoImage] = useState(false);
  const brands = useMemo(() => Array.from(new Set(rows.map((r) => r.brand).filter(Boolean))).sort((a, b) => a.localeCompare(b, "vi")), [rows]);

  const list = useMemo(() => {
    const nq = normalize(q.trim());
    return rows.filter(
      (r) =>
        (!nq || normalize(`${r.name} ${r.brand} ${r.code}`).includes(nq)) &&
        (!brand || r.brand === brand) &&
        (!onlyNoImage || !r.image)
    );
  }, [rows, q, brand, onlyNoImage]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Tìm tên, hãng, mã…"
          className="min-w-56 flex-1 rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-brand-600 focus:outline-none"
        />
        <select value={brand} onChange={(e) => setBrand(e.target.value)} className="rounded-lg border border-stone-300 px-3 py-2 text-sm">
          <option value="">Tất cả hãng</option>
          {brands.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
        <label className="flex items-center gap-2 text-sm text-stone-700">
          <input type="checkbox" checked={onlyNoImage} onChange={(e) => setOnlyNoImage(e.target.checked)} />
          Chỉ sản phẩm chưa có ảnh
        </label>
        <span className="text-sm text-stone-500">{list.length} sản phẩm</span>
      </div>
      <ul className="divide-y divide-stone-100 rounded-2xl bg-white ring-1 ring-stone-200">
        {list.slice(0, 300).map((r) => (
          <li key={r.id}>
            <Link href={`/noi-bo/quan-tri/${r.id}`} className="flex items-center gap-3 px-3 py-2 hover:bg-brand-50/60">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-stone-50">
                {r.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={r.image} alt="" className="h-full w-full object-contain" loading="lazy" />
                ) : (
                  <span className="text-[10px] text-red-500">chưa ảnh</span>
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-stone-900">{r.name}</span>
                <span className="block truncate text-xs text-stone-500">
                  {[r.brand, r.code, r.status].filter(Boolean).join(" · ")}
                </span>
              </span>
              <span className="text-xs font-medium text-brand-700">Sửa →</span>
            </Link>
          </li>
        ))}
      </ul>
      {list.length > 300 && <p className="mt-3 text-sm text-stone-500">Đang hiện 300 sản phẩm đầu, hãy gõ tìm để thu hẹp.</p>}
    </div>
  );
}
