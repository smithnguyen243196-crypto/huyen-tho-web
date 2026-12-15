import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPageBlocks, getPublicProduct } from "@/lib/notion/queries";
import { productTypeColor } from "@/lib/format";
import { ZaloLink } from "@/components/ZaloButton";
import NotionContent from "@/components/NotionContent";
import SafeImg from "@/components/SafeImg";
import { TEL_URL, ZALO_PHONE_DISPLAY } from "@/lib/contact";
import { orderPageForProduct } from "@/lib/content/dat-mua";

export const revalidate = 600;
// Không tạo sẵn lúc build; trang tạo ở lần xem đầu rồi lưu lại (làm mới sau 10 phút hoặc khi lưu ở trang quản trị).
export async function generateStaticParams() {
  return [];
}

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const product = await getPublicProduct(id);
  if (!product) return {};
  return {
    title: product.name,
    description: product.usage ? product.usage.slice(0, 160) : `Thông tin sản phẩm ${product.name}`,
    openGraph: product.images[0] ? { images: [product.images[0]] } : undefined,
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 border-b border-brand-100 pb-2 text-sm font-bold uppercase tracking-wider text-brand-700">{title}</h2>
      {children}
    </section>
  );
}

function Text({ value }: { value: string }) {
  return <p className="whitespace-pre-line leading-relaxed text-stone-700">{value}</p>;
}

/**
 * Liều dùng trong Notion thường dính liền: "lúa/khô vằn: ... 14 ngày lúa/lem lép hạt: ...".
 * Tách mỗi "cây/bệnh:" thành một dòng, in đậm phần cây/bệnh.
 */
function Dosage({ value }: { value: string }) {
  const parts = value
    .split(/(?<=\bngày|[.%])\s+(?=[^.:/]{1,40}\/[^.:]{1,40}:)/u)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length < 2) return <Text value={value} />;
  return (
    <ul className="space-y-2">
      {parts.map((part, i) => {
        const m = part.match(/^([^:]{1,70}):\s*([\s\S]*)$/);
        return (
          <li key={i} className="rounded-lg bg-brand-50/60 px-3 py-2 leading-relaxed text-stone-700">
            {m ? (
              <>
                <span className="font-semibold text-stone-900">🔹 {m[1].charAt(0).toUpperCase() + m[1].slice(1)}:</span> {m[2]}
              </>
            ) : (
              part
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Mỗi dòng (hoặc ý cách nhau bởi "•", "-", ";") thành một gạch đầu dòng. */
function Bullets({ value }: { value: string }) {
  const items = value
    .split(/\n|•|(?:^|\s)-\s|;/)
    .map((x) => x.trim())
    .filter(Boolean);
  return (
    <ul className="mt-2 space-y-2">
      {items.map((it, i) => (
        <li key={i} className="flex gap-2.5 leading-relaxed text-stone-700">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
          {it}
        </li>
      ))}
    </ul>
  );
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
  const product = await getPublicProduct(id);
  if (!product) notFound();

  // Bỏ các dòng nháp còn ghi chú "[CẦN BỔ SUNG ...]" để khách không thấy.
  const blocks = (await getPageBlocks(id).catch(() => [])).filter((b) => {
    const data = (b as unknown as Record<string, { rich_text?: { plain_text: string }[] }>)[b.type];
    const text = data?.rich_text?.map((t) => t.plain_text).join("") ?? "";
    return !/CẦN BỔ SUNG/i.test(text);
  });
  const hasStructuredBody = blocks.some((b) => b.type === "heading_1");
  const orderPage = orderPageForProduct(product.id);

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
          <div>
            <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl bg-stone-100">
              {product.images[0] ? (
                <SafeImg src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
              ) : (
                <span className="text-5xl opacity-60">🧪</span>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="mt-3 grid grid-cols-3 gap-2">
                {product.images.slice(1, 4).map((src) => (
                  <a key={src} href={src} target="_blank" rel="noopener" className="block aspect-square overflow-hidden rounded-xl bg-stone-100 ring-1 ring-stone-200/70 hover:ring-brand-500">
                    <SafeImg src={src} alt={product.name} className="h-full w-full object-cover" />
                  </a>
                ))}
              </div>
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
            {orderPage && (
              <Link
                href={`/dat-mua/${orderPage.slug}`}
                className="mb-3 flex items-center justify-center gap-2 rounded-2xl bg-orange-500 py-4 text-lg font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600 sm:max-w-sm"
              >
                🛒 Đặt mua · Xem video kết quả
              </Link>
            )}
            <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-2">
              <ZaloLink>Hỏi giá &amp; tư vấn qua Zalo</ZaloLink>
              <a href={TEL_URL} className="text-sm font-medium text-stone-700 hover:text-brand-700">
                hoặc gọi <b className="text-stone-900">{ZALO_PHONE_DISPLAY}</b>
              </a>
            </div>
          </div>
        </section>

        {/* Nội dung: nếu thân trang Notion đã viết theo mẫu (có Heading 1) thì dùng nguyên văn,
            còn không thì dựng các mục từ thuộc tính sản phẩm. */}
        {hasStructuredBody ? (
          <>
            <article className="rounded-3xl bg-white p-5 ring-1 ring-stone-200/70 sm:p-8">
              <NotionContent blocks={blocks} />
            </article>
            {/* Thông tin theo nhãn đăng ký (từ các cột Notion), bổ sung cho phần viết tay ở trên. */}
            {(product.usage || product.regNo || product.techNotes) && (
              <article className="mt-6 space-y-8 rounded-3xl bg-white p-5 ring-1 ring-stone-200/70 sm:p-8">
                <Section title="Thông tin theo nhãn đăng ký">
                  <dl>
                    <InfoRow label="Hoạt chất / hàm lượng" value={product.activeIngredient || null} />
                    <InfoRow label="Nhà sản xuất" value={product.manufacturer || product.distributor} />
                    <InfoRow label="Xuất xứ" value={product.origin || null} />
                    <InfoRow label="Số đăng ký" value={product.regNo || null} />
                  </dl>
                </Section>
                {product.usage && (
                  <Section title="Liều dùng theo nhãn">
                    <Dosage value={product.usage} />
                  </Section>
                )}
                {product.techNotes && (
                  <Section title="Lưu ý khi sử dụng">
                    <Text value={product.techNotes} />
                  </Section>
                )}
              </article>
            )}
          </>
        ) : (
          <article className="space-y-8 rounded-3xl bg-white p-5 ring-1 ring-stone-200/70 sm:p-8">
            {(product.strengths || product.shortDesc) && (
              <Section title="Hiệu quả thực tế">
                {product.shortDesc && <Text value={product.shortDesc} />}
                {product.strengths && (
                  <>
                    <h3 className="mt-4 text-lg font-bold text-stone-900">Công dụng nổi bật</h3>
                    <Bullets value={product.strengths} />
                  </>
                )}
              </Section>
            )}
            <Section title="Thông tin kỹ thuật">
              <dl>
                <InfoRow label="Hoạt chất / hàm lượng" value={product.activeIngredient || null} />
                <InfoRow label="Nhóm" value={product.detailTypes.join(", ") || null} />
                <InfoRow label="Quy cách" value={product.volumes.join(", ") || null} />
                <InfoRow label="Nhà sản xuất" value={product.manufacturer || product.distributor} />
                <InfoRow label="Xuất xứ" value={product.origin || null} />
                <InfoRow label="Số đăng ký" value={product.regNo || null} />
              </dl>
            </Section>
            {(product.usage || product.techNotes) && (
              <Section title="Khuyến cáo kỹ thuật">
                {product.usage && <Dosage value={product.usage} />}
                {product.techNotes && (
                  <>
                    <h3 className="mt-4 font-semibold text-stone-900">Lưu ý</h3>
                    <Text value={product.techNotes} />
                  </>
                )}
              </Section>
            )}
            {blocks.length > 0 && (
              <Section title="Chi tiết sản phẩm">
                <NotionContent blocks={blocks} />
              </Section>
            )}
          </article>
        )}
      </div>
    </main>
  );
}
