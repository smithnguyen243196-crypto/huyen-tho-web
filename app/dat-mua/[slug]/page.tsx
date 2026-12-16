import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ORDER_PAGES, getOrderPage } from "@/lib/content/dat-mua";
import { stampedImages } from "@/lib/stamped";
import VideoKetQua from "@/components/dat-mua/VideoKetQua";
import KhungDatMua from "@/components/dat-mua/KhungDatMua";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ORDER_PAGES.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = getOrderPage(slug);
  if (!page) return {};
  const image = stampedImages(page.kiotCode)[0];
  const description = `${page.tagline}. ${page.benefits.map((b) => b.title).join(", ")}. Gọi/Zalo đặt hàng.`;
  return {
    title: `Đặt mua ${page.name}`,
    description,
    openGraph: { title: `${page.name} - ${page.benefits.map((b) => b.title).join(" · ")}`, description, images: image ? [image] : undefined },
  };
}

export default async function DatMuaPage({ params }: Params) {
  const { slug } = await params;
  const page = getOrderPage(slug);
  if (!page) notFound();
  const images = stampedImages(page.kiotCode);

  return (
    <main className="flex-1 bg-[#f6f5f1] pb-24 sm:pb-10">
      <div className="mx-auto w-full max-w-5xl px-4 py-5 sm:px-6 sm:py-8">
        {/* Tên sản phẩm */}
        <section className="mb-4 flex items-center gap-4 rounded-3xl bg-white p-4 ring-1 ring-stone-200/70">
          {images[0] && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={images[0]} alt={page.name} className="h-24 w-24 shrink-0 rounded-2xl bg-stone-100 object-cover sm:h-28 sm:w-28" />
          )}
          <div className="min-w-0">
            <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-stone-900 sm:text-3xl">{page.name}</h1>
            <p className="mt-1 text-sm text-stone-600">{page.tagline}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-semibold text-stone-700">{page.quyCach}</span>
              {page.badges.map((b) => (
                <span key={b} className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-800 ring-1 ring-inset ring-brand-200">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </section>

        <div className="grid gap-5 lg:grid-cols-[1fr_380px] lg:items-start">
          <div className="space-y-5">
            <VideoKetQua video={page.video} poster={images[0] ?? ""} />

            {/* Công dụng */}
            <section className="rounded-3xl bg-white p-5 ring-1 ring-stone-200/70 sm:p-6">
              <h2 className="mb-4 text-lg font-extrabold text-stone-900">Công dụng chính</h2>
              <ul className="grid grid-cols-2 gap-3">
                {page.benefits.map((b) => (
                  <li key={b.title} className="rounded-2xl bg-brand-50/70 p-3.5">
                    <span className="text-3xl" aria-hidden>{b.icon}</span>
                    <p className="mt-1.5 font-bold leading-snug text-stone-900">{b.title}</p>
                    <p className="mt-1 text-sm leading-snug text-stone-600">{b.desc}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="space-y-5 lg:sticky lg:top-24">
            <KhungDatMua name={page.shortName} quyCach={page.quyCach} soLuong={page.soLuong} />

            <section className="rounded-3xl bg-white p-5 ring-1 ring-stone-200/70">
              <h2 className="text-base font-bold text-stone-900">Dùng cho</h2>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {page.crops.map((c) => (
                  <span key={c} className="rounded-full bg-stone-100 px-3 py-1 text-sm text-stone-700">{c}</span>
                ))}
              </div>
              <h2 className="mt-4 text-base font-bold text-stone-900">Cách dùng</h2>
              <ul className="mt-2 space-y-1.5 text-sm text-stone-700">
                {page.cachDung.map((c) => (
                  <li key={c} className="flex gap-2">
                    <span className="text-brand-600">✔</span>
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-stone-100 pt-3 text-sm text-stone-500">
                🏡 Huyên Thọ phân phối vật tư nông nghiệp từ năm 1996. Tư vấn miễn phí cách dùng theo từng cây.
              </p>
              <Link href={`/san-pham/${page.notionId}`} className="mt-3 inline-block text-sm font-semibold text-brand-700 hover:underline">
                Xem thông tin chi tiết sản phẩm →
              </Link>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
