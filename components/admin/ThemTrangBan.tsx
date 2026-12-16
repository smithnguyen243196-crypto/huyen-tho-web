"use client";

import { useActionState, useMemo, useState } from "react";
import { taoTrangBan, type KetQua } from "@/app/noi-bo/ban-hang/actions";

type SP = { id: string; name: string; quyCach: string };
const o = "w-full rounded-lg px-2.5 py-2 ring-1 ring-stone-300 focus:outline-none focus:ring-2 focus:ring-brand-600";

/** Thêm sản phẩm bán mới: tìm sản phẩm (đã có ảnh trên web), đặt đường dẫn và giá 1 chai. */
export default function ThemTrangBan({ list, disabled }: { list: SP[]; disabled: boolean }) {
  const [tim, setTim] = useState("");
  const [chon, setChon] = useState("");
  const [state, action, pending] = useActionState<KetQua, FormData>(taoTrangBan, null);
  const loc = useMemo(() => {
    const q = tim.trim().toLowerCase();
    return (q ? list.filter((p) => p.name.toLowerCase().includes(q)) : list).slice(0, 60);
  }, [list, tim]);

  return (
    <form action={action} className="space-y-3 rounded-2xl bg-white p-5 ring-1 ring-stone-200">
      <h2 className="text-lg font-bold text-stone-900">➕ Thêm sản phẩm bán</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm">
          <span className="font-semibold text-stone-700">Tìm sản phẩm</span>
          <input className={o} value={tim} onChange={(e) => setTim(e.target.value)} placeholder="Gõ tên, vd: Gold 79" />
        </label>
        <label className="text-sm">
          <span className="font-semibold text-stone-700">Chọn ({loc.length}{loc.length === 60 ? "+" : ""})</span>
          <select name="sanPham" className={o} value={chon} onChange={(e) => setChon(e.target.value)} required>
            <option value="">-- chọn sản phẩm --</option>
            {loc.map((p) => (
              <option key={p.id} value={p.id}>{p.name}{p.quyCach ? ` (${p.quyCach})` : ""}</option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="font-semibold text-stone-700">Đường dẫn</span> <span className="text-stone-500">(để trống thì tự đặt theo tên)</span>
          <div className="flex items-center gap-1"><span className="text-stone-500">/mua/</span><input name="slug" className={o} placeholder="vd: gold-79" /></div>
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label className="text-sm">
            <span className="font-semibold text-stone-700">Giá 1 chai</span>
            <input name="gia" inputMode="numeric" className={o} required placeholder="185000" />
          </label>
          <label className="text-sm">
            <span className="font-semibold text-stone-700">Giá niêm yết</span>
            <input name="niemYet" inputMode="numeric" className={o} placeholder="215000" />
          </label>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending || disabled || !chon} className="rounded-xl bg-brand-600 px-5 py-2.5 font-semibold text-white hover:bg-brand-700 disabled:opacity-50">
          {pending ? "Đang thêm..." : "Thêm sản phẩm"}
        </button>
        {state && <span className={`text-sm ${state.ok ? "text-brand-700" : "text-red-600"}`}>{state.message}</span>}
      </div>
      <p className="text-xs text-stone-500">Chỉ hiện sản phẩm đã có ảnh đóng logo trên web. Trang mới tạm ẩn cho tới khi anh điền đủ nội dung theo nhãn và bỏ dấu “Tạm ẩn”.</p>
    </form>
  );
}
