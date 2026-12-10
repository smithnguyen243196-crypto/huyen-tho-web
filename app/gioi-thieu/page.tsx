import type { Metadata } from "next";
import Image from "next/image";
import { ABOUT } from "@/lib/content/gioi-thieu";
import { ZaloLink } from "@/components/ZaloButton";

export const metadata: Metadata = { title: "Giới thiệu", description: "Giới thiệu Vật tư nông nghiệp Huyên Thọ." };

export default function GioiThieuPage() {
  return (
    <main className="flex-1">
      {/* Banner */}
      <section className="px-4 pt-6 sm:px-6">
        <div className="relative mx-auto flex h-64 max-w-7xl items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-brand-500 via-brand-400 to-lime-300 sm:h-96">
          <Image src="/logo-icon.png" alt="" width={256} height={256} className="absolute -right-10 -top-10 h-72 w-72 opacity-10 brightness-0 invert sm:h-[28rem] sm:w-[28rem]" />
          <h1 className="relative text-4xl font-extrabold tracking-tight text-white sm:text-6xl">Về chúng tôi</h1>
        </div>
      </section>

      {/* Giới thiệu + Tầm nhìn/Sứ mệnh/Giá trị */}
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="mb-4 text-lg font-bold text-stone-900">{ABOUT.companyName}</h2>
          <div className="mb-8 space-y-4 leading-relaxed text-stone-600">
            {ABOUT.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="space-y-3">
            {ABOUT.pillars.map((p, i) => (
              <details key={p.title} open={i === 0} className="group rounded-2xl bg-stone-100 px-6 py-4 open:bg-brand-50">
                <summary className="flex cursor-pointer list-none items-center justify-between font-bold uppercase text-stone-900 [&::-webkit-details-marker]:hidden">
                  {p.title}
                  <span className="text-xl text-brand-600 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-stone-700">{p.text}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="flex min-h-72 items-end overflow-hidden rounded-3xl bg-gradient-to-t from-brand-500 to-brand-100 p-6">
          <div className="text-white">
            <Image src="/logo-trang.png" alt="Huyên Thọ" width={1200} height={317} className="mb-2 h-10 w-auto" />
            <p className="text-lg font-semibold">Chọn đúng thuốc, phun đúng lúc</p>
            <p className="text-sm text-brand-50/90">Tiết kiệm chi phí cho bà con</p>
          </div>
        </div>
      </section>

      {/* Hành trình */}
      <section className="bg-brand-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="mb-10 text-3xl font-bold tracking-tight text-stone-900">Hành trình phát triển</h2>
          <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2">
            {ABOUT.timeline.map((t, i) => (
              <div key={i} className="w-72 shrink-0 snap-start rounded-3xl bg-white p-6 ring-1 ring-brand-100 sm:w-80">
                <div className="mb-16 text-5xl font-light text-brand-600">{t.year}</div>
                <div className="mb-2 text-lg font-semibold text-stone-900">{t.title}</div>
                <p className="text-sm text-stone-600">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cam kết */}
      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <h2 className="mb-5 text-4xl font-light tracking-tight text-stone-900 sm:text-5xl">
          Sự cam kết <span className="font-bold text-brand-600">của chúng tôi</span>
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-stone-600">{ABOUT.commitment}</p>
        <ZaloLink />
      </section>
    </main>
  );
}
