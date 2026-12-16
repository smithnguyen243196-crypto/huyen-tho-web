"use client";

import { useActionState, useState } from "react";
import { luuGia, thuTelegram, type KetQua } from "@/app/noi-bo/ban-hang/actions";
import { dong, sapXep, tinhGia, type BangGia, type MocGia } from "@/lib/ban-hang/gia";

const o = "w-full rounded-lg px-2.5 py-2 ring-1 ring-stone-300 focus:outline-none focus:ring-2 focus:ring-brand-600";
const so = (v: string) => Math.max(0, parseInt(v.replace(/\D/g, ""), 10) || 0);

export default function SuaBangGia({ init, disabled }: { init: BangGia; disabled: boolean }) {
  const [b, setB] = useState<BangGia>(init);
  const [state, action, pending] = useActionState<KetQua, FormData>(luuGia, null);
  const setMoc = (i: number, patch: Partial<MocGia>) => setB((x) => ({ ...x, moc: x.moc.map((m, j) => (j === i ? { ...m, ...patch } : m)) }));
  const clean = sapXep(b);

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="data" value={JSON.stringify(clean)} />
      <div className="grid gap-3 sm:grid-cols-4">
        <label className="text-sm">
          <span className="font-semibold text-stone-700">Giá lẻ niêm yết</span>
          <input className={o} inputMode="numeric" value={b.niemYet || ""} onChange={(e) => setB({ ...b, niemYet: so(e.target.value) })} />
        </label>
        <label className="text-sm">
          <span className="font-semibold text-stone-700">Phí ship</span>
          <input className={o} inputMode="numeric" value={b.phiShip || ""} onChange={(e) => setB({ ...b, phiShip: so(e.target.value) })} />
        </label>
        <label className="text-sm">
          <span className="font-semibold text-stone-700">Miễn ship từ (chai)</span>
          <input className={o} inputMode="numeric" value={b.mienShipTu || ""} disabled={!b.mienShip} onChange={(e) => setB({ ...b, mienShipTu: Math.max(1, so(e.target.value)) })} />
        </label>
        <label className="flex items-end gap-2 pb-2 text-sm font-semibold text-stone-700">
          <input type="checkbox" className="h-5 w-5 accent-brand-600" checked={b.mienShip} onChange={(e) => setB({ ...b, mienShip: e.target.checked })} />
          Bật miễn ship
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="text-left text-stone-500">
              <th className="pb-2 pr-2 font-semibold">Từ (chai)</th>
              <th className="pb-2 pr-2 font-semibold">Giá / chai</th>
              <th className="pb-2 pr-2 font-semibold">Quà tặng khi đạt mốc</th>
              <th className="pb-2 pr-2 font-semibold">Giảm thêm (đ)</th>
              <th className="pb-2 pr-2 font-semibold">Nổi bật</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {b.moc.map((m, i) => (
              <tr key={i} className="align-top">
                <td className="py-1 pr-2 w-20"><input className={o} inputMode="numeric" value={m.tu || ""} onChange={(e) => setMoc(i, { tu: so(e.target.value) })} /></td>
                <td className="py-1 pr-2 w-32"><input className={o} inputMode="numeric" value={m.gia || ""} onChange={(e) => setMoc(i, { gia: so(e.target.value) })} /></td>
                <td className="py-1 pr-2"><input className={o} value={m.qua} placeholder="Vd: Tặng 1 bình xịt 2 lít" onChange={(e) => setMoc(i, { qua: e.target.value })} /></td>
                <td className="py-1 pr-2 w-28"><input className={o} inputMode="numeric" value={m.giamThem || ""} onChange={(e) => setMoc(i, { giamThem: so(e.target.value) })} /></td>
                <td className="py-1 pr-2 w-16 text-center"><input type="radio" name="noiBat" className="mt-2.5 h-4 w-4 accent-brand-600" checked={b.mocNoiBat === m.tu} onChange={() => setB({ ...b, mocNoiBat: m.tu })} /></td>
                <td className="py-1">
                  <button type="button" onClick={() => setB({ ...b, moc: b.moc.filter((_, j) => j !== i) })} className="mt-1.5 text-stone-400 hover:text-red-600" aria-label="Xoá mốc">✕</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button type="button" onClick={() => setB({ ...b, moc: [...b.moc, { tu: 0, gia: 0, qua: "", giamThem: 0 }] })} className="text-sm font-semibold text-brand-700 hover:underline">+ Thêm mốc</button>

      {clean.moc.length > 0 && (
        <div className="rounded-xl bg-stone-50 p-3 text-xs text-stone-600">
          <p className="mb-1 font-semibold text-stone-700">Khách sẽ thấy:</p>
          {clean.moc.map((m) => {
            const g = tinhGia(clean, m.tu);
            return (
              <p key={m.tu}>
                {m.tu} chai: {dong(g.tong)} (gồm ship {g.phiShip ? dong(g.phiShip) : "0đ"}){m.qua ? ` · 🎁 ${m.qua}` : ""}
              </p>
            );
          })}
        </div>
      )}

      <div className="flex items-center gap-3">
        <button type="submit" disabled={pending || disabled} className="rounded-xl bg-brand-600 px-5 py-2.5 font-semibold text-white hover:bg-brand-700 disabled:opacity-50">
          {pending ? "Đang lưu..." : "Lưu giá & quà"}
        </button>
        {state && <span className={`text-sm ${state.ok ? "text-brand-700" : "text-red-600"}`}>{state.message}</span>}
      </div>
    </form>
  );
}

export function NutThuTelegram() {
  const [state, action, pending] = useActionState<KetQua>(thuTelegram, null);
  return (
    <form action={action} className="flex items-center gap-2">
      {state && <span className={state.ok ? "" : "text-red-600"}>{state.message}</span>}
      <button disabled={pending} className="shrink-0 rounded-lg bg-white px-3 py-1.5 font-semibold ring-1 ring-brand-300">{pending ? "..." : "Gửi tin thử"}</button>
    </form>
  );
}
