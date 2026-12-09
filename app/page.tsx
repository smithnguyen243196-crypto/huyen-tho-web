import Image from "next/image";
import Link from "next/link";
import { CROPS } from "@/lib/crops";
import { ZaloLink } from "@/components/ZaloButton";
import { TEL_URL, ZALO_PHONE_DISPLAY } from "@/lib/contact";

const CROP_INFO: Record<string, { emoji: string; text: string }> = {
  lua: { emoji: "🌾", text: "Từ làm đất, mạ, đẻ nhánh đến trổ chín" },
  "sau-rieng": { emoji: "🌳", text: "Ra đọt, nuôi bông, nuôi trái, phục hồi" },
  xoai: { emoji: "🥭", text: "Xử lý ra hoa, đậu trái, nuôi trái" },
};

const crops = Object.entries(CROPS).map(([slug, label]) => ({
  slug,
  label,
  ...(CROP_INFO[slug] ?? { emoji: "🌱", text: "Xem quy trình chăm sóc" }),
}));

const steps = [
  {
    n: "01",
    title: "Hiểu rõ thuốc trước khi phun",
    text: "Mỗi sản phẩm có công dụng, liều dùng và thời điểm phun được giải thích dễ hiểu.",
  },
  {
    n: "02",
    title: "Làm đúng theo giai đoạn",
    text: "Biết cây đang ở giai đoạn nào thì cần phòng bệnh gì, bón gì, phun gì.",
  },
  {
    n: "03",
    title: "Hỏi kỹ thuật viên khi cần",
    text: "Chụp hình cây bệnh gửi Zalo, Huyên Thọ hướng dẫn cách xử lý phù hợp, miễn phí.",
  },
];

function ArrowRight() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
      <path fillRule="evenodd" d="M3 10a.75.75 0 0 1 .75-.75h10.6l-3.9-3.7a.75.75 0 1 1 1.04-1.08l5.25 5a.75.75 0 0 1 0 1.08l-5.25 5a.75.75 0 1 1-1.04-1.08l3.9-3.72H3.75A.75.75 0 0 1 3 10Z" clipRule="evenodd" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <main className="flex-1">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_80%_10%,var(--color-brand-100),transparent_70%),radial-gradient(40%_50%_at_0%_100%,var(--color-brand-50),transparent_70%)]"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.35fr_1fr] lg:pb-24 lg:pt-20">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3 py-1 text-sm font-medium text-brand-700">
              <span className="h-2 w-2 rounded-full bg-brand-500" /> Vật tư nông nghiệp Huyên Thọ
            </span>
            <h1 className="mb-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-stone-900 sm:text-5xl lg:text-[3.4rem]">
              Đúng thuốc, đúng lúc,
              <br />
              <span className="text-brand-600">mùa vụ bội thu.</span>
            </h1>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-stone-600">
              Tra cứu sản phẩm, công dụng, cách dùng và quy trình chăm sóc lúa, sầu riêng, xoài. Dành
              cho bà con nông dân và đại lý.
            </p>
            <form
              action="/san-pham"
              method="get"
              className="mb-6 flex max-w-xl items-center gap-2 rounded-full border border-stone-200 bg-white p-1.5 shadow-lg shadow-brand-900/5 focus-within:border-brand-400"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="ml-3 h-5 w-5 shrink-0 text-stone-400" aria-hidden>
                <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.45 4.39l3.08 3.08a.75.75 0 1 1-1.06 1.06l-3.08-3.08A7 7 0 0 1 2 9Z" clipRule="evenodd" />
              </svg>
              <input
                type="text"
                name="q"
                placeholder="Tìm thuốc: đạo ôn, rầy nâu, thán thư..."
                className="min-w-0 flex-1 bg-transparent px-1 py-2.5 text-base text-stone-900 placeholder:text-stone-400 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-brand-600 px-6 py-2.5 font-semibold text-white transition hover:bg-brand-700"
              >
                Tìm
              </button>
            </form>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <ZaloLink />
              <a href={TEL_URL} className="font-medium text-stone-700 hover:text-brand-700">
                hoặc gọi <span className="font-bold text-stone-900">{ZALO_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          <div className="relative mx-auto hidden aspect-square w-full max-w-sm lg:block">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-100 to-brand-50" />
            <div className="absolute inset-10 rounded-full bg-white shadow-2xl shadow-brand-900/10" />
            <Image src="/logo-icon.png" alt="" width={256} height={256} className="absolute inset-0 m-auto h-40 w-40" />
            <div className="absolute -left-6 top-12 rounded-2xl border border-stone-100 bg-white px-4 py-3 shadow-xl shadow-brand-900/5">
              <div className="text-xs text-stone-500">Tư vấn kỹ thuật</div>
              <div className="font-bold text-stone-900">Miễn phí qua Zalo</div>
            </div>
            <div className="absolute -right-4 bottom-16 rounded-2xl border border-stone-100 bg-white px-4 py-3 shadow-xl shadow-brand-900/5">
              <div className="text-xs text-stone-500">Quy trình theo</div>
              <div className="font-bold text-stone-900">Từng giai đoạn cây</div>
            </div>
          </div>
        </div>
      </section>

      {/* CROPS */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-600">Quy trình canh tác</p>
            <h2 className="text-3xl font-bold tracking-tight text-stone-900">Bà con đang trồng cây gì?</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {crops.map((crop) => (
            <Link
              key={crop.slug}
              href={`/quy-trinh/${crop.slug}`}
              className="group relative overflow-hidden rounded-3xl border border-stone-200 bg-white p-6 transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/5"
            >
              <div className="mb-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-3xl transition group-hover:bg-brand-100">
                {crop.emoji}
              </div>
              <div className="mb-1 text-xl font-bold text-stone-900">{crop.label}</div>
              <p className="mb-4 text-sm text-stone-500">{crop.text}</p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                Xem quy trình <ArrowRight />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* PRODUCTS CTA */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <Link
          href="/san-pham"
          className="group flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-br from-brand-50 to-lime-50 p-8 ring-1 ring-brand-100 transition hover:ring-brand-300 sm:flex-row sm:items-center sm:p-10"
        >
          <div>
            <h2 className="mb-2 text-2xl font-bold text-stone-900 sm:text-3xl">Xem tất cả sản phẩm</h2>
            <p className="max-w-xl text-stone-600">
              Lọc theo cây trồng và loại thuốc, đọc công dụng và hướng dẫn sử dụng của từng sản phẩm.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white transition group-hover:gap-3">
            Danh sách sản phẩm <ArrowRight />
          </span>
        </Link>
      </section>

      {/* WHY */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-600">Đồng hành cùng bà con</p>
        <h2 className="mb-8 text-3xl font-bold tracking-tight text-stone-900">Vì sao chọn Huyên Thọ?</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="rounded-3xl bg-stone-50 p-6">
              <div className="mb-6 text-sm font-bold text-brand-600">{s.n}</div>
              <div className="mb-2 text-lg font-bold text-stone-900">{s.title}</div>
              <p className="text-stone-600">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
