import Link from "next/link";
import { CROPS } from "@/lib/crops";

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

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
      <section className="mb-10 rounded-lg bg-green-800 px-6 py-10 text-white">
        <h1 className="mb-2 text-2xl font-bold">Tra cứu sản phẩm &amp; quy trình BVTV</h1>
        <p className="mb-6 max-w-xl text-green-50">
          Tìm nhanh thông tin sản phẩm, liều dùng và quy trình sử dụng theo từng giai đoạn cây trồng
          để tư vấn khách hàng ngay tại đồng ruộng.
        </p>
        <form action="/san-pham" method="get" className="flex max-w-md gap-2">
          <input
            type="text"
            name="q"
            placeholder="Tìm tên sản phẩm, ví dụ: đạo ôn, rầy nâu..."
            className="w-full rounded-md border-0 px-3 py-2 text-sm text-stone-900 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-md bg-white px-4 py-2 text-sm font-medium text-green-800 hover:bg-green-50"
          >
            Tìm
          </button>
        </form>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-lg font-semibold text-stone-900">Quy trình theo cây trồng</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {crops.map((crop) => (
            <Link
              key={crop.slug}
              href={`/quy-trinh/${crop.slug}`}
              className="rounded-lg border border-stone-200 bg-white p-5 text-center shadow-sm transition hover:border-green-600 hover:shadow-md"
            >
              <div className="mb-2 text-3xl">{crop.emoji}</div>
              <div className="font-medium text-stone-900">{crop.label}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link
          href="/san-pham"
          className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm transition hover:border-green-600 hover:shadow-md"
        >
          <div className="mb-1 font-medium text-stone-900">📦 Danh sách sản phẩm</div>
          <p className="text-sm text-stone-600">
            Xem đầy đủ sản phẩm, lọc theo cây trồng, loại thuốc, giá bán và hướng dẫn sử dụng.
          </p>
        </Link>
        <Link
          href="/noi-bo"
          className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm transition hover:border-green-600 hover:shadow-md"
        >
          <div className="mb-1 font-medium text-stone-900">🏢 Quy trình nội bộ theo công ty</div>
          <p className="text-sm text-stone-600">
            Khu vực nhân viên — cần mật khẩu nội bộ để xem quy trình theo từng công ty phân phối.
          </p>
        </Link>
      </section>
    </main>
  );
}
