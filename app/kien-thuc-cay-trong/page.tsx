import type { Metadata } from "next";
import Link from "next/link";
import { CROP_GROUPS } from "@/lib/content/cay-trong";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Kiến thức cây trồng",
  description: "Quy trình canh tác, phòng trừ sâu bệnh theo từng giai đoạn cho lúa, sầu riêng, xoài.",
};

export default function KienThucPage() {
  return (
    <main className="flex-1 bg-[#f6f5f1]">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <PageHero title="Kiến thức cây trồng">
          Từ kinh nghiệm thực tế trên đồng ruộng, Huyên Thọ tổng hợp quy trình chăm sóc, phòng trừ sâu
          bệnh theo từng giai đoạn để bà con áp dụng ngay.
        </PageHero>
        <div className="space-y-12">
          {CROP_GROUPS.map((g) => (
            <section key={g.name}>
              <h2 className="mb-5 flex items-center gap-3 text-2xl font-semibold uppercase tracking-tight text-stone-900">
                <span className="text-3xl">{g.icon}</span> {g.name}
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                {g.crops.map((c) => (
                  <Link key={c.slug} href={`/quy-trinh/${c.slug}`} className="group overflow-hidden rounded-2xl bg-white p-3 ring-1 ring-stone-200/70 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-900/5 hover:ring-brand-300">
                    <div className={`mb-3 flex aspect-[4/3] items-center justify-center rounded-xl bg-gradient-to-br ${c.bg} text-6xl transition group-hover:scale-[1.02]`}>
                      {c.emoji}
                    </div>
                    <div className="px-1 font-semibold uppercase text-stone-900">{c.label}</div>
                    <div className="mt-2 border-t border-stone-100 px-1 pt-2 text-center text-xs font-semibold uppercase tracking-wider text-brand-700">
                      Xem chi tiết
                    </div>
                  </Link>
                ))}
                {g.topics?.map((t) => (
                  <Link key={t.href} href={t.href} className="group overflow-hidden rounded-2xl bg-white p-3 ring-1 ring-stone-200/70 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-900/5 hover:ring-brand-300">
                    <div className={`mb-3 flex aspect-[4/3] items-center justify-center rounded-xl bg-gradient-to-br ${t.bg} text-6xl transition group-hover:scale-[1.02]`}>
                      {t.emoji}
                    </div>
                    <div className="px-1 font-semibold uppercase text-stone-900">{t.label}</div>
                    <div className="px-1 text-xs text-stone-500">{t.note}</div>
                    <div className="mt-2 border-t border-stone-100 px-1 pt-2 text-center text-xs font-semibold uppercase tracking-wider text-brand-700">
                      Xem chi tiết
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
