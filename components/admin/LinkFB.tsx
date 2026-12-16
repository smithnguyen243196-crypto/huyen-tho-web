"use client";

import { useState } from "react";

/** Link trang bán để dán lên Facebook, có mã theo dõi (utm) để biết đơn đến từ bài nào. */
export default function LinkFB({ base, slug }: { base: string; slug: string }) {
  const [chienDich, setChienDich] = useState("");
  const [daChep, setDaChep] = useState(false);
  const camp = chienDich.trim() ? `${slug}-${chienDich.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}` : slug;
  const link = `${base}/mua/${slug}?utm_source=facebook&utm_campaign=${camp}`;
  const chep = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setDaChep(true);
      setTimeout(() => setDaChep(false), 2000);
    } catch {
      window.prompt("Chép link này:", link);
    }
  };
  return (
    <div className="rounded-xl bg-brand-50 p-3 ring-1 ring-brand-100">
      <p className="text-sm font-semibold text-stone-800">🔗 Link đăng Facebook</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <input
          value={chienDich}
          onChange={(e) => setChienDich(e.target.value)}
          placeholder="Tên bài/quảng cáo (không bắt buộc), vd: video-sau-rieng"
          className="min-w-0 flex-1 rounded-lg bg-white px-2.5 py-2 text-sm ring-1 ring-stone-300"
        />
        <button type="button" onClick={chep} className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
          {daChep ? "✔ Đã chép" : "Chép link"}
        </button>
      </div>
      <p className="mt-1.5 break-all text-xs text-stone-600">{link}</p>
    </div>
  );
}
