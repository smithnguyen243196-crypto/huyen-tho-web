"use client";

import { useActionState, useState } from "react";
import { luuGia, taiAnh, thuTelegram, type KetQua } from "@/app/noi-bo/ban-hang/actions";
import { dong, sapXep, tinhGia, type NoiDungSua, type TrangSua, type BangGia, type DanhGia, type KetQua as AnhKetQua, type MocGia } from "@/lib/ban-hang/gia";
import { shrink } from "@/components/admin/EditForm";

const o = "w-full rounded-lg px-2.5 py-2 ring-1 ring-stone-300 focus:outline-none focus:ring-2 focus:ring-brand-600";
const so = (v: string) => Math.max(0, parseInt(v.replace(/\D/g, ""), 10) || 0);

export default function SuaBangGia({ init, disabled }: { init: BangGia; disabled: boolean }) {
  const [b, setB] = useState<BangGia>(init);
  const [state, action, pending] = useActionState<KetQua, FormData>(luuGia, null);
  const setMoc = (i: number, patch: Partial<MocGia>) => setB((x) => ({ ...x, moc: x.moc.map((m, j) => (j === i ? { ...m, ...patch } : m)) }));
  const tach = (t: string[]) => t.map((x) => x.trim()).filter(Boolean);
  const clean = sapXep({
    ...b,
    noiDung: b.noiDung && { dungCho: tach(b.noiDung.dungCho), cachDung: tach(b.noiDung.cachDung), luuY: tach(b.noiDung.luuY) },
    trang: b.trang && { ...b.trang, nhan: tach(b.trang.nhan), congDung: tach(b.trang.congDung) },
  });

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="data" value={JSON.stringify(clean)} />
      {b.trang && <SuaTrang t={b.trang} onChange={(trang) => setB({ ...b, trang })} />}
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

      <SuaNoiDung
        nd={b.noiDung ?? { dungCho: [], cachDung: [], luuY: [] }}
        onChange={(noiDung) => setB({ ...b, noiDung })}
      />
      <SuaKetQua list={b.ketQua} onChange={(ketQua) => setB({ ...b, ketQua })} />
      <SuaDanhGia list={b.danhGia} onChange={(danhGia) => setB({ ...b, danhGia })} />

      <div className="sticky bottom-0 -mx-5 flex items-center gap-3 border-t border-stone-200 bg-white/95 px-5 py-3 backdrop-blur">
        <button type="submit" disabled={pending || disabled} className="rounded-xl bg-brand-600 px-5 py-2.5 font-semibold text-white hover:bg-brand-700 disabled:opacity-50">
          {pending ? "Đang lưu..." : "Lưu tất cả"}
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

/** Nút chọn ảnh: thu nhỏ trên máy rồi tải lên Notion, trả id khối ảnh. */
function ChonAnh({ onDone, label = "Chọn ảnh" }: { onDone: (id: string) => void; label?: string }) {
  const [dang, setDang] = useState(false);
  const [loi, setLoi] = useState("");
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-brand-700">
      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (!f) return;
          setDang(true);
          setLoi("");
          const fd = new FormData();
          fd.set("file", await shrink(f));
          const r = await taiAnh(fd);
          setDang(false);
          if (r.ok) onDone(r.id);
          else setLoi(r.message);
        }}
      />
      <span className="rounded-lg px-3 py-1.5 ring-1 ring-brand-300">{dang ? "Đang tải ảnh..." : label}</span>
      {loi && <span className="font-normal text-red-600">{loi}</span>}
    </label>
  );
}

function SuaKetQua({ list, onChange }: { list: AnhKetQua[]; onChange: (l: AnhKetQua[]) => void }) {
  const set = (i: number, p: Partial<AnhKetQua>) => onChange(list.map((k, j) => (j === i ? { ...k, ...p } : k)));
  return (
    <fieldset className="rounded-xl bg-stone-50 p-4">
      <legend className="px-1 font-bold text-stone-900">Hiệu quả sau khi sử dụng (ảnh vườn thật)</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((k, i) => (
          <div key={k.anh} className="flex gap-3 rounded-xl bg-white p-3 ring-1 ring-stone-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/anh-ban/${k.anh}`} alt="" className="h-24 w-20 shrink-0 rounded-lg object-cover" />
            <div className="min-w-0 flex-1 space-y-1.5">
              <input className={o} value={k.tieuDe} placeholder="Vd: Sầu riêng chú Tư, Cai Lậy" onChange={(e) => set(i, { tieuDe: e.target.value })} />
              <input className={o} value={k.moTa} placeholder="Vd: 15 ngày sau tưới, rễ tơ trắng ra nhiều" onChange={(e) => set(i, { moTa: e.target.value })} />
              <div className="flex gap-3 text-xs">
                {i > 0 && <button type="button" className="text-stone-500" onClick={() => onChange([list[i], ...list.filter((_, j) => j !== i)])}>Đưa lên đầu</button>}
                <button type="button" className="text-red-600" onClick={() => onChange(list.filter((_, j) => j !== i))}>Xoá</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3">
        <ChonAnh label="+ Thêm ảnh hiệu quả" onDone={(anh) => onChange([...list, { anh, tieuDe: "", moTa: "" }])} />
      </div>
    </fieldset>
  );
}

const DG_MOI: DanhGia = { ten: "", noi: "", cay: "", sao: 5, noiDung: "", anh: "", ngay: "" };

function SuaDanhGia({ list, onChange }: { list: DanhGia[]; onChange: (l: DanhGia[]) => void }) {
  const set = (i: number, p: Partial<DanhGia>) => onChange(list.map((d, j) => (j === i ? { ...d, ...p } : d)));
  return (
    <fieldset className="rounded-xl bg-stone-50 p-4">
      <legend className="px-1 font-bold text-stone-900">Đánh giá của bà con</legend>
      <p className="mb-3 text-xs text-stone-500">Chỉ nhập đánh giá thật (chép từ tin nhắn Zalo, cuộc gọi của khách). Đánh giá mới đặt lên đầu. Thiếu tên hoặc nội dung thì không hiện.</p>
      <div className="space-y-3">
        {list.map((d, i) => (
          <div key={i} className="space-y-2 rounded-xl bg-white p-3 ring-1 ring-stone-200">
            <div className="grid gap-2 sm:grid-cols-4">
              <input className={o} value={d.ten} placeholder="Tên: Chú Hùng" onChange={(e) => set(i, { ten: e.target.value })} />
              <input className={o} value={d.noi} placeholder="Nơi: Cai Lậy, Tiền Giang" onChange={(e) => set(i, { noi: e.target.value })} />
              <input className={o} value={d.cay} placeholder="Cây: Sầu riêng" onChange={(e) => set(i, { cay: e.target.value })} />
              <input className={o} value={d.ngay} placeholder="Ngày: 12/2026" onChange={(e) => set(i, { ngay: e.target.value })} />
            </div>
            <textarea className={o} rows={2} value={d.noiDung} placeholder="Nội dung khách nói" onChange={(e) => set(i, { noiDung: e.target.value })} />
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <span className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" aria-label={`${n} sao`} onClick={() => set(i, { sao: n })} className={`text-xl ${n <= d.sao ? "text-amber-400" : "text-stone-300"}`}>★</button>
                ))}
              </span>
              {d.anh ? (
                <span className="flex items-center gap-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/anh-ban/${d.anh}`} alt="" className="h-10 w-10 rounded object-cover" />
                  <button type="button" className="text-xs text-stone-500" onClick={() => set(i, { anh: "" })}>Bỏ ảnh</button>
                </span>
              ) : (
                <ChonAnh label="Kèm ảnh" onDone={(anh) => set(i, { anh })} />
              )}
              <button type="button" className="ml-auto text-xs text-red-600" onClick={() => onChange(list.filter((_, j) => j !== i))}>Xoá đánh giá</button>
            </div>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => onChange([{ ...DG_MOI }, ...list])} className="mt-3 text-sm font-semibold text-brand-700 hover:underline">+ Thêm đánh giá</button>
    </fieldset>
  );
}

/** Dùng cho / Cách dùng / Lưu ý: mỗi dòng là một ý. Để trống cả ô thì trang dùng nội dung theo nhãn. */
function SuaNoiDung({ nd, onChange }: { nd: NoiDungSua; onChange: (nd: NoiDungSua) => void }) {
  const o = "mt-1 w-full rounded-lg px-2.5 py-2 text-sm leading-relaxed ring-1 ring-stone-300 focus:outline-none focus:ring-2 focus:ring-brand-600";
  const o1 = (k: keyof NoiDungSua, label: string, goiY: string, rows: number) => (
    <label className="block text-sm">
      <span className="font-semibold text-stone-700">{label}</span> <span className="text-stone-500">{goiY}</span>
      <textarea
        className={o}
        rows={rows}
        value={nd[k].join("\n")}
        onChange={(e) => onChange({ ...nd, [k]: e.target.value.split("\n") })}
      />
    </label>
  );
  return (
    <div className="space-y-3 rounded-xl border border-stone-200 p-4">
      <div>
        <h3 className="font-bold text-stone-900">Dùng cho · Cách dùng · Lưu ý</h3>
        <p className="text-xs text-stone-500">Mỗi dòng là một ý. Nội dung phải khớp nhãn chai. Xoá trống cả ô thì trang tự dùng nội dung mặc định theo nhãn.</p>
      </div>
      {o1("dungCho", "Dùng cho", "(mỗi dòng 1 loại cây)", 4)}
      {o1("cachDung", "Cách dùng", "(mỗi dòng 1 bước hoặc 1 loại cây)", 7)}
      {o1("luuY", "Lưu ý", "(mỗi dòng 1 ý)", 4)}
    </div>
  );
}

/** Thông tin sản phẩm trên trang bán: tên, mô tả, công dụng, video, thông tin nhãn. */
function SuaTrang({ t, onChange }: { t: TrangSua; onChange: (t: TrangSua) => void }) {
  const o = "mt-1 w-full rounded-lg px-2.5 py-2 text-sm ring-1 ring-stone-300 focus:outline-none focus:ring-2 focus:ring-brand-600";
  const set = (patch: Partial<TrangSua>) => onChange({ ...t, ...patch });
  const o1 = (k: "ten" | "tenNgan" | "moTa" | "quyCach" | "soDangKy" | "phanPhoi" | "xuatXu" | "video", label: string, goiY = "") => (
    <label className="block text-sm">
      <span className="font-semibold text-stone-700">{label}</span>
      <input className={o} value={t[k]} placeholder={goiY} onChange={(e) => set({ [k]: e.target.value } as Partial<TrangSua>)} />
    </label>
  );
  return (
    <div className="space-y-3 rounded-xl border border-stone-200 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-bold text-stone-900">Thông tin sản phẩm trên trang</h3>
        <label className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold ${t.an ? "bg-amber-100 text-amber-800" : "bg-brand-50 text-brand-800"}`}>
          <input type="checkbox" className="h-4 w-4 accent-amber-600" checked={t.an} onChange={(e) => set({ an: e.target.checked })} />
          {t.an ? "Đang tạm ẩn (khách chưa xem được)" : "Tạm ẩn trang"}
        </label>
      </div>
      <p className="text-xs text-stone-500">Nội dung phải đúng nhãn chai: không tự thêm công dụng, liều hay đối tượng không có trên nhãn.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {o1("ten", "Tên đầy đủ")}
        {o1("tenNgan", "Tên ngắn (trên nút, tin Telegram)")}
        {o1("moTa", "Dòng mô tả dưới tên", "vd: Phân bón hữu cơ bón gốc dạng nước")}
        {o1("quyCach", "Thể tích / quy cách", "vd: Chai 450ml")}
      </div>
      <label className="block text-sm">
        <span className="font-semibold text-stone-700">Thành phần</span> <span className="text-stone-500">(mỗi dòng 1 chất theo nhãn, tối đa 6, vd: Hữu cơ 50%)</span>
        <textarea className={o} rows={3} value={t.nhan.join("\n")} onChange={(e) => set({ nhan: e.target.value.split("\n") })} />
      </label>
      <label className="block text-sm">
        <span className="font-semibold text-stone-700">Công dụng</span> <span className="text-stone-500">(mỗi dòng: biểu tượng, tiêu đề, dấu hai chấm, mô tả. Vd: 🌱 Kích rễ mạnh: Rễ trắng ra nhiều)</span>
        <textarea className={o} rows={5} value={t.congDung.join("\n")} onChange={(e) => set({ congDung: e.target.value.split("\n") })} />
      </label>
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="font-semibold text-stone-700">Logo công ty</span>
        {t.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/anh-ban/${t.logo}`} alt="" className="h-9 w-auto rounded ring-1 ring-stone-200" />
        ) : (
          <span className="text-stone-500">(chưa tải, trang dùng logo mặc định nếu có)</span>
        )}
        <ChonAnh label={t.logo ? "Đổi logo" : "Tải logo lên"} onDone={(id) => set({ logo: id })} />
        {t.logo && <button type="button" onClick={() => set({ logo: "" })} className="text-stone-400 hover:text-red-600">Xoá</button>}
      </div>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        {o1("video", "Link video hiệu quả (YouTube/Facebook)", "https://youtube.com/shorts/...")}
        <label className="flex items-center gap-2 pb-2 text-sm text-stone-700">
          <input type="checkbox" className="h-4 w-4 accent-brand-600" checked={t.videoNgang} onChange={(e) => set({ videoNgang: e.target.checked })} />
          Video quay ngang
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {o1("soDangKy", "Số đăng ký / lưu hành")}
        {o1("phanPhoi", "Nhà phân phối")}
        {o1("xuatXu", "Xuất xứ / loại", "vd: Việt Nam · Thuốc trừ sâu")}
      </div>
    </div>
  );
}
