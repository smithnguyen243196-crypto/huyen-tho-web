"use client";

import { useActionState, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { datHang, type KetQuaDatHang } from "@/app/mua/[slug]/actions";
import { dong, ngayGiaoDuKien, tinhGia, type BangGia } from "@/lib/ban-hang/gia";
import { TEL_URL, ZALO_PHONE_DISPLAY, ZALO_URL } from "@/lib/contact";

/**
 * Bảng chọn số chai (giá theo mốc + quà) và biểu mẫu đặt hàng.
 * Thanh dưới cùng luôn hiện tổng tiền và nút Đặt hàng.
 */
const khongDoi = () => () => {};

export default function KhungBanHang({ slug, ten, quyCach, bang }: { slug: string; ten: string; quyCach: string; bang: BangGia }) {
  const [soChai, setSoChai] = useState(bang.mocNoiBat || bang.moc[0].tu);
  const [state, action, pending] = useActionState<KetQuaDatHang, FormData>(datHang, null);
  const nguonRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const g = useMemo(() => tinhGia(bang, soChai), [bang, soChai]);
  // Ngày giao tính theo đồng hồ của khách (trang được dựng sẵn nên không tính trên máy chủ).
  const ngayGiao = useSyncExternalStore(khongDoi, () => ngayGiaoDuKien(), () => "");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const s = [p.get("utm_source"), p.get("utm_campaign"), p.get("utm_content")].filter(Boolean).join(" / ");
    if (nguonRef.current) nguonRef.current.value = s || (p.has("fbclid") ? "Facebook" : "");
  }, [state]);

  useEffect(() => {
    if (state) formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [state]);

  const coQua = bang.moc.some((m) => m.qua);
  const giamToiDa = Math.max(0, ...bang.moc.map((m) => tinhGia(bang, m.tu).tietKiem));
  const coGiamGia = bang.niemYet > Math.min(...bang.moc.map((m) => m.gia));
  const toiForm = () => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <>
      {/* Bảng chọn gói */}
      <section id="chon-goi" className="scroll-mt-16 rounded-3xl bg-white p-4 ring-1 ring-stone-200/80 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-stone-900 sm:text-xl">{giamToiDa > 0 ? "Chọn gói tiết kiệm" : coQua ? "Mua nhiều, nhận quà" : "Chọn số lượng"}</h2>
          {giamToiDa > 0 ? (
            <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-orange-700 ring-1 ring-amber-300">
              Giảm đến {dong(giamToiDa)}
            </span>
          ) : coQua ? (
            <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-orange-700 ring-1 ring-amber-300">🎁 Có quà tặng</span>
          ) : null}
        </div>
        <p className="mt-1 text-sm text-stone-600">
          {coGiamGia && <>Giá lẻ <span className="line-through">{dong(bang.niemYet)}</span>/chai.{" "}</>}
          {bang.mienShip ? (bang.mienShipTu <= 1 ? "Miễn phí giao hàng. " : `Miễn phí giao từ ${bang.mienShipTu} chai. `) : ""}
          Kiểm hàng rồi mới trả tiền.
        </p>
        {ngayGiao && (
          <p className="mt-2 rounded-xl bg-brand-50 px-3 py-2 text-sm text-stone-700 ring-1 ring-brand-100">
            🚚 Đặt hôm nay, dự kiến nhận <b className="text-brand-800">{ngayGiao}</b>
          </p>
        )}

        <div className="mt-3 grid gap-2.5" role="radiogroup" aria-label="Chọn số chai">
          {bang.moc.map((m, i) => {
            const chon = g.moc.tu === m.tu;
            const tk = tinhGia(bang, m.tu);
            // "Tiết kiệm nhất" chỉ khi mốc cuối thật sự rẻ hơn mốc đầu.
            const cuoi = i === bang.moc.length - 1 && bang.moc.length > 1 && m.gia < bang.moc[0].gia;
            return (
              <button
                key={m.tu}
                type="button"
                role="radio"
                aria-checked={chon}
                onClick={() => setSoChai(m.tu)}
                className={`relative flex items-center gap-3 rounded-2xl border-2 px-4 py-2.5 text-left transition active:scale-[0.99] ${
                  chon
                    ? "border-brand-600 bg-brand-50 shadow-md shadow-brand-600/10"
                    : "border-stone-200 bg-white hover:border-brand-300"
                }`}
              >
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-[15px] font-bold text-stone-900">{m.tu === 1 ? "1 chai" : `${m.tu} chai`}</span>
                    {bang.mocNoiBat === m.tu && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-orange-700 ring-1 ring-amber-300">Nhà vườn chọn nhiều</span>
                    )}
                    {cuoi && bang.mocNoiBat !== m.tu && (
                      <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[11px] font-bold text-white">Tiết kiệm nhất</span>
                    )}
                  </span>
                  <span className="flex items-baseline gap-1">
                    <span className="text-xl font-extrabold text-red-600">{dong(m.gia)}</span>
                    <span className="text-sm text-stone-500">/ chai</span>
                  </span>
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-base font-extrabold text-brand-700">Tổng {dong(tk.tienHang - tk.giamThem)}</span>
                    {tk.tietKiem > 0 && <span className="text-xs font-bold text-red-600">Tiết kiệm {dong(tk.tietKiem)}</span>}
                  </span>
                  {m.qua && (
                    <span className="mt-1.5 inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-amber-100 to-orange-100 px-2 py-1 text-sm font-bold text-orange-800 ring-1 ring-amber-300">
                      🎁 {/^(tặng|miễn|free)/i.test(m.qua.trim()) ? m.qua : `Tặng ${m.qua}`}
                    </span>
                  )}
                  {m.giamThem > 0 && <span className="block text-sm font-semibold text-orange-700">Giảm thêm {dong(m.giamThem)}</span>}
                </span>
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${chon ? "border-brand-600" : "border-stone-300"}`}>
                  {chon && <span className="h-3 w-3 rounded-full bg-brand-600" />}
                </span>
              </button>
            );
          })}
        </div>

        {/* Số chai tuỳ chọn */}
        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-stone-50 px-4 py-3">
          <span className="text-sm font-semibold text-stone-700">Hoặc nhập số chai</span>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Bớt 1 chai" onClick={() => setSoChai((n) => Math.max(1, n - 1))} className="h-10 w-10 rounded-xl bg-white text-xl font-bold text-brand-700 ring-1 ring-brand-200">−</button>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              value={soChai}
              onChange={(e) => setSoChai(Math.max(1, parseInt(e.target.value, 10) || 1))}
              className="h-10 w-16 rounded-xl bg-white text-center text-lg font-bold ring-1 ring-stone-200"
              aria-label="Số chai"
            />
            <button type="button" aria-label="Thêm 1 chai" onClick={() => setSoChai((n) => n + 1)} className="h-10 w-10 rounded-xl bg-brand-600 text-xl font-bold text-white">+</button>
          </div>
        </div>

        {g.mocKe && (g.mocKe.gia < g.donGia || g.mocKe.qua) && (
          <div className="mt-3">
            <div className="h-2 overflow-hidden rounded-full bg-stone-100">
              <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all" style={{ width: `${Math.min(100, (g.soChai / g.mocKe.tu) * 100)}%` }} />
            </div>
            <p className="mt-1.5 text-sm text-stone-700">
              Mua thêm <b>{g.mocKe.tu - g.soChai} chai</b> để
              {g.mocKe.gia < g.donGia ? <> được giá <b className="text-red-600">{dong(g.mocKe.gia)}</b>/chai</> : null}
              {g.mocKe.gia < g.donGia && g.mocKe.qua ? " và" : null}
              {g.mocKe.qua ? <> nhận <b className="text-brand-700">🎁 {g.mocKe.qua}</b></> : null}.
            </p>
          </div>
        )}
        {!coQua && <p className="sr-only">Hiện chưa có quà tặng.</p>}
      </section>

      {/* Biểu mẫu đặt hàng */}
      <section ref={formRef} id="dat-hang" className="scroll-mt-16 rounded-3xl bg-white p-4 ring-2 ring-orange-400 sm:p-6">
        {state?.ok ? (
          <div className="py-4 text-center">
            <p className="text-4xl">✅</p>
            <h2 className="mt-2 text-xl font-extrabold text-stone-900">Đã nhận đơn {state.maDon}</h2>
            <p className="mt-2 text-stone-600">Huyên Thọ sẽ gọi lại để xác nhận đơn và hẹn ngày giao. Cần gấp, bà con gọi hoặc nhắn Zalo {ZALO_PHONE_DISPLAY}.</p>
          </div>
        ) : (
          <form action={action} className="space-y-3">
            <h2 className="text-lg font-extrabold text-stone-900 sm:text-xl">🛒 Đặt hàng, giao tận nhà</h2>
            <input type="hidden" name="slug" value={slug} />
            <input type="hidden" name="soChai" value={g.soChai} />
            <input type="hidden" name="nguon" ref={nguonRef} defaultValue="" />
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <div className="rounded-2xl bg-amber-50 p-3.5 text-sm ring-1 ring-amber-200">
              <div className="flex justify-between"><span>{ten} ({quyCach}) × {g.soChai}</span><span>{dong(g.tienHang)}</span></div>
              {g.giamThem > 0 && <div className="flex justify-between text-brand-700"><span>Giảm thêm</span><span>−{dong(g.giamThem)}</span></div>}
              <div className="flex justify-between"><span>Giao hàng</span><span>{g.phiShip ? dong(g.phiShip) : "Miễn phí"}</span></div>
              <div className="flex justify-between gap-3 text-stone-600"><span>🚚 Dự kiến nhận</span><span className="text-right font-semibold text-stone-800">{ngayGiao || "3–5 ngày sau khi đặt"}</span></div>
              {g.moc.qua && <div className="flex justify-between font-semibold text-orange-700"><span>Quà tặng</span><span className="text-right">🎁 {g.moc.qua}</span></div>}
              <div className="mt-1.5 flex justify-between border-t border-amber-200 pt-1.5 text-base font-extrabold"><span>Tổng thanh toán</span><span className="text-red-600">{dong(g.tong)}</span></div>
            </div>

            <label className="block">
              <span className="text-sm font-semibold text-stone-700">Họ tên</span>
              <input name="ten" required autoComplete="name" className="mt-1 w-full rounded-xl px-3.5 py-3 ring-1 ring-stone-300 focus:outline-none focus:ring-2 focus:ring-brand-600" placeholder="Vd: Nguyễn Văn Tư" />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-stone-700">Số điện thoại</span>
              <input name="sdt" required type="tel" inputMode="tel" autoComplete="tel" className="mt-1 w-full rounded-xl px-3.5 py-3 ring-1 ring-stone-300 focus:outline-none focus:ring-2 focus:ring-brand-600" placeholder="Vd: 0912 345 678" />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-stone-700">Địa chỉ nhận hàng</span>
              <input name="diaChi" required autoComplete="street-address" className="mt-1 w-full rounded-xl px-3.5 py-3 ring-1 ring-stone-300 focus:outline-none focus:ring-2 focus:ring-brand-600" placeholder="Ấp, xã, huyện, tỉnh" />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-stone-700">Ghi chú <span className="font-normal text-stone-400">(không bắt buộc)</span></span>
              <input name="ghiChu" className="mt-1 w-full rounded-xl px-3.5 py-3 ring-1 ring-stone-300 focus:outline-none focus:ring-2 focus:ring-brand-600" placeholder="Vd: cây đang ra bông, gọi sau 5 giờ chiều" />
            </label>
            <label className="flex items-start gap-2.5 text-sm text-stone-600">
              <input type="checkbox" name="dongY" className="mt-0.5 h-5 w-5 shrink-0 accent-brand-600" />
              <span>
                Tôi đồng ý cho Huyên Thọ dùng tên, số điện thoại và địa chỉ này để gọi xác nhận và giao đơn hàng.{" "}
                <a href="/chinh-sach" className="text-brand-700 underline" target="_blank">Chính sách bảo mật</a>
              </span>
            </label>

            {state && !state.ok && <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700">{state.loi}</p>}

            <button type="submit" disabled={pending} className="w-full rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 py-4 text-lg font-extrabold tracking-wide text-white shadow-lg shadow-orange-500/30 transition hover:brightness-105 active:scale-[0.99] disabled:opacity-60">
              {pending ? "Đang gửi..." : `ĐẶT MUA NGAY · ${dong(g.tong)}`}
            </button>
            <p className="text-center text-xs text-stone-500">Chưa cần trả tiền bây giờ. Huyên Thọ gọi xác nhận trước khi giao.</p>
          </form>
        )}
      </section>

      {/* Thanh dưới cùng (điện thoại) */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-stone-200 bg-white/95 px-3 py-2 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-2">
          <a href={TEL_URL} aria-label="Gọi Huyên Thọ" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-stone-100 text-xl">📞</a>
          <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" aria-label="Nhắn Zalo" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-zalo text-sm font-bold text-white">Zalo</a>
          <button type="button" onClick={toiForm} className="flex h-12 flex-1 items-center justify-between gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 px-4 font-extrabold text-white shadow-md shadow-orange-500/30">
            <span className="whitespace-nowrap">ĐẶT MUA</span>
            <span className="whitespace-nowrap text-sm font-bold">{g.soChai} chai · {dong(g.tong)}</span>
          </button>
        </div>
      </div>
    </>
  );
}
