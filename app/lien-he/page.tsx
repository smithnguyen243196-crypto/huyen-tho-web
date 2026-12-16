import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { ZaloLink } from "@/components/ZaloButton";
import { TEL_URL, ZALO_PHONE_DISPLAY } from "@/lib/contact";

export const metadata: Metadata = { title: "Liên hệ", description: "Liên hệ Huyên Thọ qua Zalo hoặc điện thoại để được tư vấn miễn phí." };

export default function LienHePage() {
  return (
    <main className="flex-1 bg-[#f6f5f1]">
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <PageHero title="Liên hệ">Bà con và đại lý cần tư vấn kỹ thuật, hỏi giá hay đặt hàng, liên hệ Huyên Thọ.</PageHero>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 ring-1 ring-stone-200/70">
            <div className="mb-1 text-sm font-semibold uppercase tracking-wider text-brand-700">Điện thoại / Zalo</div>
            <a href={TEL_URL} className="mb-6 block text-3xl font-extrabold text-stone-900">{ZALO_PHONE_DISPLAY}</a>
            <ZaloLink />
          </div>
          <div className="rounded-3xl bg-white p-8 ring-1 ring-stone-200/70">
            <div className="mb-1 text-sm font-semibold uppercase tracking-wider text-brand-700">Địa chỉ cửa hàng</div>
            <p className="mb-4 text-stone-700">(Anh Smith bổ sung địa chỉ)</p>
            <div className="mb-1 text-sm font-semibold uppercase tracking-wider text-brand-700">Giờ làm việc</div>
            <p className="text-stone-700">(Đang cập nhật)</p>
          </div>
        </div>
      </div>
    </main>
  );
}
