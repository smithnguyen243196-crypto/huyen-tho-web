/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QR_BASE, QR_PAGES, getQrPage } from "@/lib/content/qr";
import ManChinhHang from "./ManChinhHang";
import { TEL_URL, ZALO_PHONE_DISPLAY, ZALO_URL } from "@/lib/contact";

/** Trang quét mã QR trên nhãn chai: thông tin sản phẩm, không giá. Nội dung: lib/content/qr.ts. */
type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return QR_PAGES.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const page = getQrPage((await params).slug);
  if (!page) return {};
  const title = `${page.ten} ${page.hieu}`;
  const url = `${QR_BASE}/${page.slug}`;
  return {
    title,
    description: page.tomTat,
    alternates: { canonical: url },
    openGraph: { title, description: page.tomTat, url, images: [new URL(page.nhanTruoc, QR_BASE).href] },
  };
}

const H2 = "text-xl font-extrabold text-[#0f2468]";

export default async function QrPage({ params }: Params) {
  const page = getQrPage((await params).slug);
  if (!page) notFound();

  return (
    <main className="flex-1 bg-white pb-24 text-stone-800">
      <ManChinhHang logo={page.logo} />
      <div className="mx-auto w-full max-w-xl">
        <header className="px-5 pt-5">
          <img src={page.logo} alt="AgriPlus" className="h-11 w-auto" />
          <div className="mt-4 flex items-center gap-3 rounded-2xl bg-gradient-to-br from-[#0b3a8c] via-[#012466] to-[#00163f] px-4 py-3.5 text-white">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="w-6 fill-none stroke-[#2b9334] stroke-[3]" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </span>
            <p className="leading-snug">
              <b className="block text-lg">Sản phẩm chính hãng</b>
              <span className="text-sm opacity-90">Công ty TNHH Giải pháp Nông nghiệp AgriPlus</span>
            </p>
          </div>
          <p className="mt-5 font-semibold text-[#c8300f]">{page.loai}</p>
          <h1 className="text-[34px] font-extrabold leading-[1.1] tracking-tight text-[#0f2468]">
            {page.ten}
            <span className="block text-[#e2430f]">{page.hieu}</span>
          </h1>
          <p className="mt-3 text-lg leading-snug">{page.tomTat}</p>
          <p className="mt-1 text-stone-600">{page.quyCach}</p>
        </header>
        <img src={page.anhBia} alt="" width={914} height={414} className="mt-3 w-full" />

        <div className="bg-[#ffd75a] px-5 py-3 text-[#0f2468]">
          <p className="font-bold">Đọc kỹ nhãn thuốc trước khi dùng. Để xa tầm với của trẻ em.</p>
        </div>

        <div className="space-y-10 px-5 pt-8">
          <section>
            <h2 className={H2}>Trừ được gì</h2>
            <ul className="mt-3 grid grid-cols-3 gap-2.5">
              {page.dichHai.map((d) => (
                <li key={d.ten}>
                  <img src={d.anh} alt={`${d.ten} hại ${d.cay.toLowerCase()}`} loading="lazy" className="aspect-[3/2] w-full rounded-lg object-cover object-left" />
                  <p className="mt-1.5 font-bold leading-tight">{d.ten}</p>
                  <p className="text-sm text-stone-600">{d.cay}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={H2}>Cách dùng</h2>
            <div className="mt-3 space-y-4">
              {page.cachDung.map((c) => (
                <div key={c.cay} className="overflow-hidden rounded-xl border border-[#f0c9bb]">
                  <h3 className="bg-[#fdeee8] px-4 py-2.5 font-bold text-[#a3260b]">
                    {c.cay}: {c.dichHai.toLowerCase()}
                  </h3>
                  <dl className="divide-y divide-stone-100 px-4">
                    {c.dong.map((d) => (
                      <div key={d.nhan} className="flex gap-3 py-2.5">
                        <dt className="w-24 shrink-0 text-stone-600">{d.nhan}</dt>
                        <dd className="font-semibold text-stone-900">{d.giaTri}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
            <p className="mt-4 text-lg">
              Ngưng phun trước thu hoạch ít nhất <b className="whitespace-nowrap text-[#c8300f]">{page.cachLy}</b>.
            </p>
          </section>

          <section>
            <h2 className={H2}>Ba gốc thuốc trong một chai</h2>
            <ul className="mt-2 divide-y divide-stone-200">
              {page.gocThuoc.map((g) => (
                <li key={g.ten} className="py-3">
                  <p className="flex items-baseline justify-between gap-3 font-bold">
                    {g.ten} <span className="shrink-0 text-[#c8300f]">{g.hamLuong}</span>
                  </p>
                  <p className="mt-0.5 leading-relaxed text-stone-700">{g.congDung}</p>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-stone-700">Đặc tính: {page.dacTinh.join(", ").toLowerCase()}.</p>
          </section>

          <section>
            <h2 className={H2}>An toàn khi sử dụng</h2>
            <p className="mt-3 rounded-xl border-2 border-[#d3330f] px-4 py-3 font-semibold text-[#a3260b]">
              Cảnh báo: {page.canhBao.join(". ")}.
            </p>
            {page.anToan.map((a) => (
              <div key={a.tieuDe} className="mt-4">
                <h3 className="font-bold">{a.tieuDe}</h3>
                <ul className="mt-1 list-disc space-y-1 pl-5 leading-relaxed text-stone-700">
                  {a.y.map((y) => <li key={y}>{y}</li>)}
                </ul>
              </div>
            ))}
          </section>

          <section>
            <h2 className={H2}>Thông tin trên nhãn</h2>
            <dl className="mt-3 space-y-3">
              {page.phapLy.map((p) => (
                <div key={p.nhan}>
                  <dt className="text-sm text-stone-600">{p.nhan}</dt>
                  <dd className="font-semibold leading-snug">{p.giaTri}</dd>
                </div>
              ))}
            </dl>
            <a href={page.nhanTruoc} className="mt-5 block">
              <img src={page.nhanTruoc} alt={`Nhãn trước ${page.ten} ${page.hieu}`} width={900} height={1431} loading="lazy" className="mx-auto w-3/5 rounded-xl ring-1 ring-stone-200" />
              <span className="mt-2 block text-center text-sm text-stone-600">Nhãn mặt trước, bấm để phóng to</span>
            </a>
          </section>
        </div>
      </div>

      <nav aria-label="Liên hệ tư vấn" className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white">
        <div className="mx-auto grid max-w-xl grid-cols-2 gap-2 p-2.5">
          <a href={TEL_URL} className="flex min-h-12 items-center justify-center rounded-xl border border-stone-300 px-2 font-bold text-stone-900">Gọi {ZALO_PHONE_DISPLAY}</a>
          <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center rounded-xl bg-zalo px-2 font-bold text-white">Hỏi qua Zalo</a>
        </div>
      </nav>
    </main>
  );
}
