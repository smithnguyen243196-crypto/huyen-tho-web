import type { KetQua } from "@/lib/ban-hang/gia";

/** "Hiệu quả sau khi sử dụng": ảnh vườn thật, kéo ngang trên điện thoại. */
export default function HieuQua({ list }: { list: KetQua[] }) {
  if (!list.length) return null;
  return (
    <section className="rounded-3xl bg-white py-4 ring-1 ring-stone-200/80 sm:py-6">
      <div className="px-4 sm:px-6">
        <h2 className="text-lg font-extrabold text-stone-900 sm:text-xl">Hiệu quả sau khi sử dụng</h2>
        <p className="mt-0.5 text-sm text-stone-500">Hình chụp tại vườn bà con đã dùng.</p>
      </div>
      <ul className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 sm:px-6 [scrollbar-width:none]">
        {list.map((k) => (
          <li key={k.anh} className="w-[78%] shrink-0 snap-start sm:w-[46%]">
            <figure className="overflow-hidden rounded-2xl bg-stone-50 ring-1 ring-stone-200/80">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/anh-ban/${k.anh}`} alt={k.tieuDe || "Hiệu quả sau khi sử dụng"} loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <figcaption className="p-3">
                {k.tieuDe && <p className="font-bold leading-snug text-stone-900">{k.tieuDe}</p>}
                {k.moTa && <p className="mt-0.5 text-sm leading-snug text-stone-600">{k.moTa}</p>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
