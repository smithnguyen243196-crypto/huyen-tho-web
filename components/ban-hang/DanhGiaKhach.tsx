"use client";

import { useState } from "react";
import { tongHopDanhGia, type DanhGia } from "@/lib/ban-hang/gia";

function Sao({ n, className = "text-base" }: { n: number; className?: string }) {
  return (
    <span className={`tracking-tight ${className}`} aria-label={`${n} sao`}>
      <span className="text-amber-400">{"★".repeat(Math.round(n))}</span>
      <span className="text-stone-200">{"★".repeat(5 - Math.round(n))}</span>
    </span>
  );
}

/** Đánh giá của bà con: điểm trung bình, số đánh giá theo sao, các thẻ đánh giá. */
export default function DanhGiaKhach({ list }: { list: DanhGia[] }) {
  const [hien, setHien] = useState(3);
  if (!list.length) return null;
  const t = tongHopDanhGia(list);

  return (
    <section className="rounded-3xl bg-white p-4 ring-1 ring-stone-200/80 sm:p-6">
      <h2 className="text-lg font-extrabold text-stone-900 sm:text-xl">Bà con nói gì sau khi dùng</h2>

      <div className="mt-3 flex items-center gap-4 rounded-2xl bg-amber-50/60 p-3.5">
        <div className="text-center">
          <p className="text-4xl font-extrabold leading-none text-stone-900">{t.tb.toLocaleString("vi-VN")}</p>
          <Sao n={t.tb} className="text-sm" />
          <p className="text-xs text-stone-500">{t.soLuong} đánh giá</p>
        </div>
        <ul className="flex-1 space-y-1">
          {[5, 4, 3, 2, 1].map((s) => (
            <li key={s} className="flex items-center gap-2 text-xs text-stone-600">
              <span className="w-6 shrink-0">{s}★</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-stone-200">
                <span className="block h-full rounded-full bg-amber-400" style={{ width: `${(t.dem[s - 1] / t.soLuong) * 100}%` }} />
              </span>
              <span className="w-5 shrink-0 text-right">{t.dem[s - 1]}</span>
            </li>
          ))}
        </ul>
      </div>

      <ul className="mt-4 space-y-3">
        {list.slice(0, hien).map((d, i) => (
          <li key={i} className="rounded-2xl p-3.5 ring-1 ring-stone-200/80">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-800">
                {d.ten.replace(/^(chú|cô|anh|chị|bác|ông|bà)\s+/i, "").charAt(0).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-bold leading-tight text-stone-900">{d.ten}</p>
                <p className="text-xs text-stone-500">{[d.noi, d.cay && `Cây: ${d.cay}`, d.ngay].filter(Boolean).join(" · ")}</p>
                <Sao n={d.sao} className="text-sm" />
              </div>
            </div>
            <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-stone-700">{d.noiDung}</p>
            {d.anh && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`/anh-ban/${d.anh}`} alt={`Ảnh vườn ${d.ten}`} loading="lazy" className="mt-2 h-40 w-40 rounded-xl object-cover ring-1 ring-stone-200" />
            )}
          </li>
        ))}
      </ul>
      {hien < list.length && (
        <button type="button" onClick={() => setHien((n) => n + 5)} className="mt-3 w-full rounded-xl bg-stone-100 py-3 text-sm font-semibold text-stone-700">
          Xem thêm {Math.min(5, list.length - hien)} đánh giá
        </button>
      )}
    </section>
  );
}
