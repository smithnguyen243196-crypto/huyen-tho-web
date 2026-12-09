import Link from "next/link";
import { CROPS } from "@/lib/crops";
import { ZaloLink } from "@/components/ZaloButton";
import { TEL_URL, ZALO_PHONE_DISPLAY } from "@/lib/contact";

const CROP_EMOJI: Record<string, string> = {
  lua: "🌾",
  "sau-rieng": "🌳",
  xoai: "🥭",
};

const crops = Object.entries(CROPS).map(([slug, label]) => ({
  slug,
  label,
  emoji: CROP_EMOJI[slug] ?? "🌱",
}));

const reasons = [
  {
    icon: "🧪",
    title: "Hiểu rõ thuốc trước khi phun",
    text: "Mỗi sản phẩm có công dụng, liều dùng và thời điểm phun được giải thích dễ hiểu.",
  },
  {
    icon: "📅",
    title: "Quy trình theo từng giai đoạn",
    text: "Biết cây đang ở giai đoạn nào thì cần phòng bệnh gì, bón gì, phun gì.",
  },
  {
    icon: "💬",
    title: "Kỹ thuật viên tư vấn miễn phí",
    text: "Chụp hình cây bệnh gửi Zalo, Huyên Thọ hướng dẫn cách xử lý phù hợp.",
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
      <section className="mb-10 rounded-2xl bg-green-800 px-6 py-10 text-white sm:px-10">
        <h1 className="mb-3 text-3xl font-bold leading-tight sm:text-4xl">
          Thuốc BVTV đúng bệnh, đúng lúc
          <br className="hidden sm:block" /> cho mùa vụ bội thu
        </h1>
        <p className="mb-6 max-w-2xl text-lg text-green-50">
          Huyên Thọ đồng hành cùng bà con nông dân và đại lý: tra cứu sản phẩm, công dụng, cách dùng
          và quy trình chăm sóc lúa, sầu riêng, xoài.
        </p>
        <form action="/san-pham" method="get" className="mb-6 flex max-w-xl gap-2">
          <input
            type="text"
            name="q"
            placeholder="Tìm thuốc theo tên hoặc bệnh: đạo ôn, rầy nâu..."
            className="w-full rounded-lg border-0 bg-white px-4 py-3 text-base text-stone-900 focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-lg bg-yellow-400 px-5 py-3 font-semibold text-green-900 hover:bg-yellow-300"
          >
            Tìm
          </button>
        </form>
        <div className="flex flex-wrap items-center gap-3">
          <ZaloLink />
          <a href={TEL_URL} className="text-green-50 underline-offset-4 hover:underline">
            hoặc gọi {ZALO_PHONE_DISPLAY}
          </a>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold text-stone-900">Bà con đang trồng cây gì?</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {crops.map((crop) => (
            <Link
              key={crop.slug}
              href={`/quy-trinh/${crop.slug}`}
              className="rounded-xl border border-stone-200 bg-white p-6 text-center shadow-sm transition hover:border-green-600 hover:shadow-md"
            >
              <div className="mb-2 text-4xl">{crop.emoji}</div>
              <div className="text-lg font-semibold text-stone-900">{crop.label}</div>
              <div className="text-sm text-stone-500">Xem quy trình chăm sóc</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <Link
          href="/san-pham"
          className="block rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition hover:border-green-600 hover:shadow-md"
        >
          <div className="mb-1 text-lg font-semibold text-stone-900">📦 Xem tất cả sản phẩm</div>
          <p className="text-stone-600">
            Lọc theo cây trồng và loại thuốc, xem công dụng và hướng dẫn sử dụng của từng sản phẩm.
          </p>
        </Link>
      </section>

      <section className="mb-4">
        <h2 className="mb-4 text-xl font-semibold text-stone-900">Vì sao chọn Huyên Thọ?</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {reasons.map((r) => (
            <div key={r.title} className="rounded-xl bg-white p-5 shadow-sm">
              <div className="mb-2 text-3xl">{r.icon}</div>
              <div className="mb-1 font-semibold text-stone-900">{r.title}</div>
              <p className="text-sm text-stone-600">{r.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
