import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPageBlocks, getProductMap } from "@/lib/notion/queries";
import { productTypeColor } from "@/lib/format";
import { ZaloLink } from "@/components/ZaloButton";
import NotionContent from "@/components/NotionContent";
import { TEL_URL, ZALO_PHONE_DISPLAY } from "@/lib/contact";

export const revalidate = 300;

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const product = (await getProductMap()).get(id);
  if (!product) return {};
  return {
    title: product.name,
    description: product.usage ? product.usage.slice(0, 160) : `Thông tin sản phẩm ${product.name}`,
    openGraph: product.images[0] ? { images: [product.images[0]] } : undefined,
  };
}

function InfoRow({ label, value }: { label: string; value: string | null }) {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-0.5 border-b border-stone-100 py-2.5 last:border-0 sm:flex-row sm:gap-4">
      <dt className="w-40 shrink-0 text-sm text-stone-500">{label}</dt>
      <dd className="text-sm font-medium text-stone-900">{value}</dd>
    </div>
  );
}

export default async function SanPhamDetailPage({ params }: Params) {
  const { id } = await params;
  const product = (await getProductMap()).get(id);
  if (!product) notFound();

  const blocks = await getPageBlocks(id).catch(() => []);

  return (
    <main className="flex-1 bg-[#f6f5f1]">
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
        <nav className="mb-6 text-sm text-stone-500">
          <Link href="/san-pham" className="hover:text-brand-700">Sản phẩm</Link>
          {product.distributor && <span> / {product.distributor}</span>}
          <span className="text-stone-900"> / {product.name}</span>
        </nav>

        {/* Phần đầu */}
        <section className="mb-6 grid gap-6 rounded-3xl bg-white p-5 ring-1 ring-stone-200/70 sm:grid-cols-[240px_1fr] sm:p-8">
          <div className="flex h-56 items-center justify-center rounded-2xl bg-stone-50 sm:h-60">
            {product.images[0] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={product.images[0]} alt={product.name} className="h-full w-full object-contain p-4" />
            ) : (
              <span className="text-5xl opacity-60">🧪</span>
            )}
          </div>
          <div className="flex flex-col">
            <div className="mb-3 flex flex-wrap gap-2">
              {product.productType && (
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${productTypeColor(product.productType)}`}>
                  {product.productType}
                </span>
              )}
              {product.distributor && (
                <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-600">
                  {product.distributor}
                </span>
              )}
            </div>
            <h1 className="mb-3 text-2xl font-extrabold uppercase tracking-tight text-stone-900 sm:text-3xl">
              {product.name}
            </h1>
            {product.crops.length > 0 && (
              <p className="mb-2 text-stone-600">
                <span className="text-stone-500">Cây trồng: </span>
                {product.crops.join(", ")}
              </p>
            )}
            {product.volumes.length > 0 && (
              <p className="mb-4 text-stone-600">
                <span className="text-stone-500">Quy cách: </span>
                {product.volumes.join(", ")}
              </p>
            )}
            <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-2">
              <ZaloLink>Hỏi giá &amp; tư vấn qua Zalo</ZaloLink>
              <a href={TEL_URL} className="text-sm font-medium text-stone-700 hover:text-brand-700">
                hoặc gọi <b className="text-stone-900">{ZALO_PHONE_DISPLAY}</b>
              </a>
            </div>
          </div>
        </section>

        {/* Nội dung chi tiết từ trang Notion */}
        {blocks.length > 0 ? (
          <article className="mb-6 rounded-3xl bg-white p-5 ring-1 ring-stone-200/70 sm:p-8">
            <NotionContent blocks={blocks} />
          </article>
        ) : (
          product.usage && (
            <article className="mb-6 rounded-3xl bg-white p-5 ring-1 ring-stone-200/70 sm:p-8">
              <h2 className="mb-3 border-b border-brand-100 pb-2 text-sm font-bold uppercase tracking-wider text-brand-700">
                Hướng dẫn sử dụng
              </h2>
              <p className="whitespace-pre-wrap leading-relaxed text-stone-700">{product.usage}</p>
            </article>
          )
        )}

        <section className="rounded-3xl bg-white p-5 ring-1 ring-stone-200/70 sm:p-8">
          <h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-brand-700">Thông tin thêm</h2>
          <dl>
            <InfoRow label="Loại thuốc cụ thể" value={product.detailTypes.join(", ") || null} />
            <InfoRow label="Giai đoạn sử dụng" value={product.usageStages.join(", ") || null} />
            <InfoRow label="Công ty" value={product.distributor} />
          </dl>
        </section>
      </div>
    </main>
  );
}
