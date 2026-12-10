import type { Metadata } from "next";
import Image from "next/image";
import { ABOUT } from "@/lib/content/gioi-thieu";
import { ZaloLink } from "@/components/ZaloButton";

export const metadata: Metadata = { title: "Giới thiệu", description: "Giới thiệu Vật tư nông nghiệp Huyên Thọ." };

export default function GioiThieuPage() {
  return (
    <main className="flex-1">
      {/* Ảnh tập thể Huyên Thọ */}
      <section className="px-4 pt-6 sm:px-6">
        <div className="relative mx-auto aspect-[4/3] max-w-7xl overflow-hidden rounded-3xl bg-stone-100 sm:aspect-[16/9]">
          <Image
            src="/gioi-thieu/tap-the.webp"
            alt="Tập thể Huyên Thọ trước cửa hàng"
            fill
            priority
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="object-cover object-[center_60%]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-6 pb-5 pt-16 sm:px-10 sm:pb-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Về chúng tôi</h1>
          </div>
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
        <div className="flex min-h-72 flex-col items-center justify-center gap-6 rounded-3xl bg-brand-50 p-8 text-center ring-1 ring-brand-100">
          <Image src="/logo.png" alt="Huyên Thọ" width={1200} height={317} className="h-auto w-64 max-w-full sm:w-80" />
          <p className="text-xl font-bold tracking-tight text-brand-700 sm:text-2xl">Gửi Niềm Tin - Trao Chất Lượng</p>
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

      {/* Trở thành đại lý */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 rounded-3xl bg-brand-50 p-8 ring-1 ring-brand-100 sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <div className="max-w-2xl">
            <h2 className="mb-3 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">{ABOUT.partner.title}</h2>
            <p className="text-stone-600">{ABOUT.partner.text}</p>
          </div>
          <ZaloLink className="shrink-0">Nhắn Zalo hợp tác</ZaloLink>
        </div>
      </section>
    </main>
  );
}
