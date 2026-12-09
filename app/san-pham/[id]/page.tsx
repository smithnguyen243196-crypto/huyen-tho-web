import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductMap } from "@/lib/notion/queries";
import { formatPrice, productTypeColor } from "@/lib/format";
import { ZaloLink } from "@/components/ZaloButton";
import type { Metadata } from "next";

export const revalidate = 300;

function InfoRow({ label, value }: { label: string; value: string | null }) {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
      <dt className="w-40 shrink-0 text-sm text-stone-500">{label}</dt>
      <dd className="text-sm text-stone-900">{value}</dd>
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = (await getProductMap()).get(id);
  if (!product) return {};
  return {
    title: product.name,
    description: product.usage ? product.usage.slice(0, 160) : `Thông tin sản phẩm ${product.name}`,
  };
}

export default async function SanPhamDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const products = await getProductMap();
  const product = products.get(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
      <Link href="/san-pham" className="mb-4 inline-block text-sm text-brand-700 hover:underline">
        ← Quay lại danh sách sản phẩm
      </Link>

      <div className="mb-6 flex flex-col gap-6 sm:flex-row">
        <div className="flex h-56 w-full shrink-0 items-center justify-center rounded-lg bg-stone-100 sm:w-56">
          {product.images[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.images[0]}
              alt={product.name}
              className="h-full w-full rounded-lg object-cover"
            />
          ) : (
            <span className="text-5xl">🧪</span>
          )}
        </div>
        <div>
          {product.productType && (
            <span
              className={`mb-2 inline-block w-fit rounded-full px-2 py-0.5 text-xs font-medium ${productTypeColor(
                product.productType
              )}`}
            >
              {product.productType}
            </span>
          )}
          <h1 className="mb-2 text-2xl font-semibold text-stone-900">{product.name}</h1>
          <p className="mb-3 text-xl font-semibold text-brand-800">
            {formatPrice(product.price)}
          </p>
          <div className="flex flex-wrap gap-1">
            {product.crops.map((crop) => (
              <span
                key={crop}
                className="rounded bg-stone-100 px-2 py-0.5 text-xs text-stone-600"
              >
                {crop}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-6 rounded-lg border border-blue-200 bg-blue-50 p-4">
        <p className="mb-3 text-sm text-stone-700">
          Bà con cần tư vấn liều dùng, cách phối thuốc hoặc mua sản phẩm này? Nhắn Zalo, kỹ thuật
          viên Huyên Thọ hỗ trợ miễn phí.
        </p>
        <ZaloLink>Hỏi Zalo về {product.name}</ZaloLink>
      </div>

      {product.usage && (
        <section className="mb-6 rounded-2xl border border-stone-200 bg-white p-4">
          <h2 className="mb-2 font-medium text-stone-900">Hướng dẫn sử dụng</h2>
          <p className="whitespace-pre-wrap text-sm text-stone-700">{product.usage}</p>
        </section>
      )}

      <section className="rounded-2xl border border-stone-200 bg-white p-4">
        <h2 className="mb-3 font-medium text-stone-900">Thông tin chi tiết</h2>
        <dl className="space-y-2">
          <InfoRow
            label="Loại thuốc cụ thể"
            value={product.detailTypes.join(", ") || null}
          />
          <InfoRow label="Giai đoạn sử dụng" value={product.usageStages.join(", ") || null} />
          <InfoRow label="Mức độ quản lý" value={product.managementLevel} />
          <InfoRow label="Thể tích / quy cách" value={product.volumes.join(", ") || null} />
          <InfoRow label="Công ty phân phối" value={product.distributor} />
        </dl>
      </section>
    </main>
  );
}
