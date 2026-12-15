"use client";

import { useState } from "react";
import { TEL_URL, ZALO_PHONE_DISPLAY, ZALO_URL } from "@/lib/contact";

/**
 * Khung đặt mua: chọn số lượng, bấm Zalo thì tin nhắn đặt hàng được chép sẵn để bà con chỉ cần dán và gửi.
 * (Link zalo.me không cho điền sẵn nội dung tin nhắn.)
 */
export default function KhungDatMua({ name, quyCach, soLuong }: { name: string; quyCach: string; soLuong: string[] }) {
  const [qty, setQty] = useState(soLuong[0] ?? "");
  const [khach, setKhach] = useState<"nong-dan" | "dai-ly">("nong-dan");
  const [copied, setCopied] = useState(false);

  const message =
    khach === "dai-ly"
      ? `Chào Huyên Thọ, đại lý tôi muốn lấy ${name} (${quyCach}), số lượng: ${qty}. Báo giá đại lý giúp tôi.`
      : `Chào Huyên Thọ, tôi muốn đặt ${name} (${quyCach}), số lượng: ${qty}. Báo giá và giao hàng giúp tôi.`;

  async function openZalo() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-3xl bg-white p-5 ring-2 ring-brand-600 sm:p-6">
      <h2 className="text-xl font-extrabold text-stone-900">Đặt mua {name}</h2>
      <p className="mt-1 text-sm text-stone-500">Chọn số lượng rồi bấm gọi hoặc nhắn Zalo. Huyên Thọ báo giá và hẹn giao hàng ngay.</p>

      <div className="mt-4 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Bạn là">
        {(
          [
            ["nong-dan", "👨‍🌾 Bà con nông dân"],
            ["dai-ly", "🏪 Đại lý lấy sỉ"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="radio"
            aria-checked={khach === key}
            onClick={() => setKhach(key)}
            className={`rounded-xl px-3 py-3 text-sm font-semibold ring-1 transition ${
              khach === key ? "bg-brand-50 text-brand-800 ring-brand-600" : "bg-white text-stone-600 ring-stone-200"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm font-semibold text-stone-700">Số lượng</p>
      <div className="mt-2 grid grid-cols-4 gap-2" role="radiogroup" aria-label="Số lượng">
        {soLuong.map((q) => (
          <button
            key={q}
            type="button"
            role="radio"
            aria-checked={qty === q}
            onClick={() => setQty(q)}
            className={`rounded-xl px-1 py-3 text-sm font-bold ring-1 transition ${
              qty === q ? "bg-brand-600 text-white ring-brand-600" : "bg-white text-stone-700 ring-stone-200"
            }`}
          >
            {q}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-3">
        <a
          href={TEL_URL}
          className="flex items-center justify-center gap-2 rounded-2xl bg-brand-600 py-4 text-lg font-bold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700"
        >
          📞 Gọi đặt hàng {ZALO_PHONE_DISPLAY}
        </a>
        <a
          href={ZALO_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={openZalo}
          className="flex items-center justify-center gap-2 rounded-2xl bg-zalo py-4 text-lg font-bold text-white shadow-lg shadow-zalo/20 transition hover:brightness-110"
        >
          💬 Nhắn Zalo đặt hàng
        </a>
      </div>

      <div className="mt-4 rounded-xl bg-stone-50 p-3 text-sm text-stone-600">
        <p className="font-semibold text-stone-700">{copied ? "✅ Đã chép tin nhắn, mở Zalo rồi dán và gửi:" : "Tin nhắn đặt hàng (tự chép khi bấm Zalo):"}</p>
        <p className="mt-1 italic">“{message}”</p>
      </div>
    </div>
  );
}
