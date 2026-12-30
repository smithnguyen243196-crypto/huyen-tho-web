import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import type { PageObjectResponse } from "@notionhq/client";
import { notion, DATA_SOURCE_IDS } from "@/lib/notion/client";
import { getRichText, getSelect, getMultiSelect, getTitle } from "@/lib/notion/mappers";
import { CATEGORY_FIELD, SELECT_FIELDS, TEXT_FIELDS, imagesOf } from "@/lib/admin";
import { ImageUploader, ProductForm } from "@/components/admin/EditForm";
import { changeImage, refreshProduct } from "../actions";
import { DUNG_SHEET } from "@/lib/sheet/san-pham";

export const metadata: Metadata = { title: "Sửa sản phẩm", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (DUNG_SHEET) redirect("/noi-bo/quan-tri"); // sửa ở đây ghi vào Notion, web không còn lấy từ đó
  const [page, ds] = await Promise.all([
    notion.pages.retrieve({ page_id: id }).catch(() => null),
    notion.dataSources.retrieve({ data_source_id: DATA_SOURCE_IDS.sanPham }),
  ]);
  if (!page || !("properties" in page)) notFound();
  const p = (page as PageObjectResponse).properties;
  const schema = ds.properties as Record<string, { type: string; select?: { options: { name: string }[] }; multi_select?: { options: { name: string }[] } }>;
  const optionsOf = (key: string) =>
    (schema[key]?.select?.options ?? schema[key]?.multi_select?.options ?? []).map((o) => o.name);
  const images = imagesOf(page as PageObjectResponse);
  const notionUrl = (page as PageObjectResponse).url;

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
      <nav className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <Link href="/noi-bo/quan-tri" className="text-stone-500 hover:text-brand-700">← Danh sách sản phẩm</Link>
        <Link href={`/san-pham/${id}`} target="_blank" className="text-brand-700 hover:underline">Xem trên web ↗</Link>
        <a href={notionUrl} target="_blank" rel="noreferrer" className="text-brand-700 hover:underline">Sửa nội dung chi tiết trong Notion ↗</a>
        <form action={refreshProduct}>
          <input type="hidden" name="id" value={id} />
          <button className="text-brand-700 hover:underline" title="Web tự cập nhật sau 10 phút; bấm để cập nhật ngay sau khi sửa trong Notion">
            ↻ Cập nhật web ngay
          </button>
        </form>
      </nav>
      <h1 className="mb-6 text-2xl font-bold text-stone-900">{getTitle(p, "Tên")}</h1>

      <section className="mb-8 rounded-2xl bg-white p-5 ring-1 ring-stone-200">
        <h2 className="mb-1 font-bold text-stone-900">Hình ảnh</h2>
        <p className="mb-4 text-sm text-stone-500">Ảnh đầu tiên là ảnh chính trên web. Sản phẩm chưa có ảnh sẽ chưa hiện trên web.</p>
        <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {images.map((img, i) => (
            <figure key={i} className="rounded-xl bg-stone-50 p-2 ring-1 ring-stone-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.url} alt={img.name} className="mb-2 h-28 w-full object-contain" />
              <form action={changeImage} className="flex justify-between gap-1 text-xs">
                <input type="hidden" name="id" value={id} />
                <input type="hidden" name="index" value={i} />
                {i === 0 ? (
                  <span className="font-semibold text-brand-700">Ảnh chính</span>
                ) : (
                  <button name="op" value="first" className="text-brand-700 hover:underline">Đặt làm chính</button>
                )}
                <button name="op" value="remove" className="text-red-600 hover:underline">Gỡ ảnh</button>
              </form>
            </figure>
          ))}
        </div>
        <ImageUploader id={id} />
      </section>

      <section className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
        <h2 className="mb-1 font-bold text-stone-900">Thông tin sản phẩm</h2>
        <p className="mb-4 text-sm text-stone-500">
          Các ô này hiện ở phần &quot;Thông tin theo nhãn&quot; và &quot;Liều dùng&quot; trên web. Phần bài viết chi tiết (Hiệu quả thực tế,
          Khuyến cáo kỹ thuật…) sửa trong Notion bằng liên kết ở trên, xong bấm &quot;Cập nhật web ngay&quot;.
        </p>
        <ProductForm
          id={id}
          fields={TEXT_FIELDS.map((f) => ({ ...f, value: getRichText(p, f.key) }))}
          selects={SELECT_FIELDS.map((key) => ({ key, value: getSelect(p, key) ?? "", options: optionsOf(key) }))}
          categories={{ options: optionsOf(CATEGORY_FIELD), value: getMultiSelect(p, CATEGORY_FIELD) }}
        />
      </section>
    </main>
  );
}
