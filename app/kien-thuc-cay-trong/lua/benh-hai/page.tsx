import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { ZaloLink } from "@/components/ZaloButton";
import { RICE_DISEASES } from "@/lib/content/benh-lua";
import { ZALO_PHONE_DISPLAY } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Bệnh hại trên lúa",
  description:
    "Nhận biết và phòng trừ các bệnh hại chính trên lúa ĐBSCL: đạo ôn, khô vằn, lem lép hạt, bạc lá, vàng lá chín sớm, đốm nâu, thối bẹ, lúa von, hoa cúc, vàng lùn.",
};

const KIND_COLORS: Record<string, string> = {
  Nấm: "bg-amber-50 text-amber-800 ring-amber-200",
  "Vi khuẩn": "bg-sky-50 text-sky-800 ring-sky-200",
  Virus: "bg-rose-50 text-rose-800 ring-rose-200",
  "Nhiều tác nhân": "bg-violet-50 text-violet-800 ring-violet-200",
};

export default function BenhHaiLuaPage() {
  return (
    <main className="flex-1 bg-[#f6f5f1]">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
        <nav className="mb-6 text-sm text-stone-500">
          <Link href="/kien-thuc-cay-trong" className="hover:text-brand-700">Kiến thức cây trồng</Link>
          <span className="mx-2">›</span>
          <span className="text-stone-700">Lúa</span>
          <span className="mx-2">›</span>
          <span className="text-stone-700">Bệnh hại</span>
        </nav>
        <PageHero title="Bệnh hại trên lúa">
          Cách nhận biết, điều kiện phát sinh và cách phòng trừ {RICE_DISEASES.length} bệnh thường gặp trên lúa ở
          ĐBSCL. Mỗi bài có gợi ý hoạt chất hiệu quả và sản phẩm phù hợp tại Huyên Thọ.
        </PageHero>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RICE_DISEASES.map((d) => (
            <Link
              key={d.slug}
              href={`/kien-thuc-cay-trong/lua/benh-hai/${d.slug}`}
              className="group flex flex-col rounded-2xl bg-white p-5 ring-1 ring-stone-200/70 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-900/5 hover:ring-brand-300"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-3xl" aria-hidden>{d.emoji}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${KIND_COLORS[d.kind]}`}>
                  {d.kind}
                </span>
              </div>
              <h2 className="text-lg font-bold text-stone-900 group-hover:text-brand-700">{d.name}</h2>
              {d.aka && <p className="mb-2 text-xs text-stone-500">Còn gọi: {d.aka}</p>}
              <p className="flex-1 text-sm leading-relaxed text-stone-600">{d.summary}</p>
              <div className="mt-4 text-sm font-semibold text-brand-700">Xem cách phòng trừ →</div>
            </Link>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-white p-6 text-center ring-1 ring-stone-200/70">
          <p className="mb-1 text-lg font-semibold text-stone-900">Ruộng có dấu hiệu lạ, chưa rõ bệnh gì?</p>
          <p className="mb-4 text-stone-600">
            Chụp hình lá, bẹ, bông gửi Zalo {ZALO_PHONE_DISPLAY}, kỹ thuật Huyên Thọ xem giúp và tư vấn thuốc phù hợp.
          </p>
          <ZaloLink>Gửi hình qua Zalo tư vấn</ZaloLink>
        </div>
      </div>
    </main>
  );
}
