import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { ZaloLink } from "@/components/ZaloButton";
import { getRiceDisease, RICE_DISEASES } from "@/lib/content/benh-lua";
import { productsForDisease } from "@/lib/benh-lua-products";
import { TEL_URL, ZALO_PHONE_DISPLAY } from "@/lib/contact";
import { getPublicProducts } from "@/lib/notion/queries";
import type { Product } from "@/lib/notion/types";

export const revalidate = 600;

export function generateStaticParams() {
  return RICE_DISEASES.map((d) => ({ slug: d.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const d = getRiceDisease(slug);
  if (!d) return {};
  return { title: `${d.name} trên lúa`, description: d.summary };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl bg-white p-5 ring-1 ring-stone-200/70 sm:p-6">
      <h2 className="mb-3 border-b border-brand-100 pb-2 text-sm font-bold uppercase tracking-wider text-brand-700">{title}</h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 leading-relaxed text-stone-700 marker:text-brand-500">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default async function BenhLuaPage({ params }: Params) {
  const { slug } = await params;
  const d = getRiceDisease(slug);
  if (!d) notFound();

  let products: Product[] = [];
  try {
    products = productsForDisease(await getPublicProducts(), d);
  } catch (e) {
    console.warn("Không tải được sản phẩm gợi ý:", (e as Error).message);
  }

  const idx = RICE_DISEASES.findIndex((x) => x.slug === d.slug);
  const others = RICE_DISEASES.filter((x) => x.slug !== d.slug);
  const next = RICE_DISEASES[(idx + 1) % RICE_DISEASES.length];

  return (
    <main className="flex-1 bg-[#f6f5f1]">
      <article className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
        <nav className="mb-6 text-sm text-stone-500">
          <Link href="/kien-thuc-cay-trong" className="hover:text-brand-700">Kiến thức cây trồng</Link>
          <span className="mx-2">›</span>
          <Link href="/kien-thuc-cay-trong/lua/benh-hai" className="hover:text-brand-700">Bệnh hại lúa</Link>
          <span className="mx-2">›</span>
          <span className="text-stone-700">{d.name}</span>
        </nav>

        <header className="mb-6">
          <div className="mb-2 flex items-center gap-3">
            <span className="text-4xl" aria-hidden>{d.emoji}</span>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-800 ring-1 ring-inset ring-brand-200">
              Bệnh do {d.kind.toLowerCase()}
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">{d.name} trên lúa</h1>
          {d.aka && <p className="mt-1 text-stone-500">Còn gọi: {d.aka}</p>}
          <p className="mt-3 text-lg leading-relaxed text-stone-700">{d.summary}</p>
        </header>

        <div className="space-y-5">
          <Section title="Tác nhân gây bệnh">
            <p className="leading-relaxed text-stone-700">{d.pathogen}</p>
          </Section>

          <Section title="Triệu chứng nhận biết">
            <dl className="space-y-3">
              {d.symptoms.map((s) => (
                <div key={s.part}>
                  <dt className="font-semibold text-stone-900">{s.part}</dt>
                  <dd className="leading-relaxed text-stone-700">{s.text}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <div className="grid gap-5 sm:grid-cols-2">
            <Section title="Điều kiện phát sinh">
              <Bullets items={d.conditions} />
            </Section>
            <Section title="Giai đoạn hay gặp">
              <p className="leading-relaxed text-stone-700">{d.stages}</p>
              {d.damage && (
                <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm leading-relaxed text-red-800">
                  <strong>Thiệt hại:</strong> {d.damage}
                </p>
              )}
            </Section>
          </div>

          <Section title="Phòng trừ bằng canh tác">
            <Bullets items={d.cultural} />
          </Section>

          <Section title="Phòng trừ bằng thuốc – hoạt chất hiệu quả">
            <p className="mb-4 leading-relaxed text-stone-700">{d.chemicalIntro}</p>
            <div className="mb-4 overflow-hidden rounded-xl ring-1 ring-stone-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-brand-50 text-brand-900">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Hoạt chất</th>
                    <th className="px-3 py-2 font-semibold">Cách tác động</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {d.actives.map((a) => (
                    <tr key={a.name} className="align-top">
                      <td className="px-3 py-2 font-semibold text-stone-900 sm:w-56">{a.name}</td>
                      <td className="px-3 py-2 text-stone-700">{a.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="mb-2 font-semibold text-stone-900">Thời điểm phun</h3>
            <Bullets items={d.timing} />
            <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm leading-relaxed text-amber-900">
              ⚠️ Liều lượng, cách pha và thời gian cách ly: luôn theo đúng nhãn sản phẩm đã đăng ký. Chỉ dùng thuốc
              có trong Danh mục thuốc BVTV được phép sử dụng tại Việt Nam. Mang đồ bảo hộ khi pha và phun thuốc.
            </p>
          </Section>

          <Section title="Sản phẩm phù hợp tại Huyên Thọ">
            {products.length > 0 ? (
              <>
                <p className="mb-4 text-sm text-stone-600">
                  Các sản phẩm có hoạt chất phù hợp với {d.name.toLowerCase()}. Bấm vào sản phẩm để xem liều dùng theo nhãn,
                  hoặc nhắn Zalo để được tư vấn chọn thuốc theo tình hình ruộng.
                </p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {products.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </>
            ) : (
              <p className="text-stone-600">
                Nhắn Zalo cho Huyên Thọ để được tư vấn sản phẩm phù hợp với {d.name.toLowerCase()} trên ruộng của anh chị.
              </p>
            )}
            <div className="mt-5 flex flex-col items-center gap-3 rounded-xl bg-brand-50 p-5 text-center sm:flex-row sm:justify-between sm:text-left">
              <div>
                <p className="font-semibold text-stone-900">Cần tư vấn chọn thuốc, liều dùng?</p>
                <p className="text-sm text-stone-600">
                  Gọi hoặc nhắn Zalo{" "}
                  <a href={TEL_URL} className="font-semibold text-brand-700">{ZALO_PHONE_DISPLAY}</a>, gửi kèm hình ruộng lúa.
                </p>
              </div>
              <ZaloLink>Gọi Zalo tư vấn</ZaloLink>
            </div>
          </Section>

          <section className="px-1 text-sm text-stone-500">
            <h2 className="mb-2 font-semibold text-stone-700">Nguồn tham khảo</h2>
            <ul className="list-disc space-y-1 pl-5">
              {d.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-brand-700 hover:underline">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-stone-200 pt-6">
          <Link href="/kien-thuc-cay-trong/lua/benh-hai" className="text-sm font-semibold text-brand-700">← Tất cả bệnh lúa</Link>
          <Link href={`/kien-thuc-cay-trong/lua/benh-hai/${next.slug}`} className="text-sm font-semibold text-brand-700">
            {next.name} →
          </Link>
        </div>

        <div className="mt-8">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-stone-500">Bệnh lúa khác</h2>
          <div className="flex flex-wrap gap-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/kien-thuc-cay-trong/lua/benh-hai/${o.slug}`}
                className="rounded-full bg-white px-3 py-1.5 text-sm text-stone-700 ring-1 ring-stone-200 hover:text-brand-700 hover:ring-brand-300"
              >
                {o.emoji} {o.name}
              </Link>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}
