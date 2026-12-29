import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ORDER_PAGES } from "@/lib/content/dat-mua";
import { getTrangBan } from "@/lib/ban-hang/trang";
import { stampedImages } from "@/lib/stamped";
import { dong } from "@/lib/ban-hang/gia";
import VideoKetQua from "@/components/dat-mua/VideoKetQua";
import KhungBanHang from "@/components/ban-hang/KhungBanHang";
import NgayGiao from "@/components/ban-hang/NgayGiao";
import HieuQua from "@/components/ban-hang/HieuQua";
import DanhGiaKhach from "@/components/ban-hang/DanhGiaKhach";
import { TEL_URL, ZALO_PHONE_DISPLAY, ZALO_URL } from "@/lib/contact";

/**
 * Trang bán hàng cho quảng cáo Facebook: video kết quả, bảng giá theo số chai + quà, đặt hàng báo về Telegram.
 * Nội dung sản phẩm: lib/content/dat-mua.ts. Giá + quà: /noi-bo/ban-hang.
 */
type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ORDER_PAGES.map((p) => ({ slug: p.slug }));
}
// Sản phẩm thêm mới trong quản trị cũng có trang (dựng khi có người mở lần đầu).
export const dynamicParams = true;
export const revalidate = 600;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const tb = await getTrangBan(slug);
  if (!tb) return {};
  const { page, bang } = tb;
  const image = stampedImages(page.kiotCode)[0];
  const giaTu = bang ? ` Chỉ từ ${dong(bang.moc[bang.moc.length - 1].gia)}/chai.` : "";
  const description = `${page.tagline}.${giaTu} Giao tận nhà, kiểm hàng rồi trả tiền.`;
  return {
    title: `${page.shortName} - ${page.quyCach}`,
    description,
    openGraph: { title: `${page.name} | Huyên Thọ`, description, images: image ? [image] : undefined },
  };
}

const CAM_KET: { icon: string; title: string; desc: React.ReactNode }[] = [
  { icon: "🚚", title: "Giao tận nhà 3–5 ngày", desc: <NgayGiao truoc="Đặt hôm nay, dự kiến nhận " /> },
  { icon: "📦", title: "Kiểm hàng rồi trả tiền", desc: "Mở xem đúng hàng mới thanh toán." },
  { icon: "🧑‍🌾", title: "Tư vấn kỹ thuật 1-1", desc: "Hỏi cách dùng theo từng cây qua Zalo." },
  { icon: "✅", title: "Hàng chính hãng", desc: "Có số đăng ký/lưu hành, tem nhãn đầy đủ." },
];

export default async function MuaPage({ params }: Params) {
  const { slug } = await params;
  const tb = await getTrangBan(slug);
  if (!tb) notFound();
  const { page, bang } = tb;
  const images = stampedImages(page.kiotCode);
  const giaThapNhat = bang.moc[bang.moc.length - 1].gia;
  // Đã ghép phần quản lý sửa ở /noi-bo/ban-hang (lib/ban-hang/trang.ts).
  const dungCho = page.crops;
  const cachDung = page.cachDung;
  const luuY = page.luuY ?? [];

  return (
    <main className="flex-1 bg-[#f7f7f4] pb-24 lg:pb-12">
      {/* Thanh trên gọn: chỉ logo + gọi, không menu để khách tập trung vào sản phẩm */}
      <div className="sticky top-0 z-40 border-b border-stone-200/70 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-3 py-2 sm:px-6">
          <Image src="/logo.png" alt="Huyên Thọ" width={1200} height={317} priority className="h-8 w-auto" />
          <a href={TEL_URL} className="rounded-full bg-brand-50 px-3 py-1.5 text-sm font-bold text-brand-700 ring-1 ring-brand-200">📞 {ZALO_PHONE_DISPLAY}</a>
        </div>
      </div>
      <div className="mx-auto w-full max-w-5xl px-3 py-4 sm:px-6 sm:py-8">
        {/* Điện thoại: một cột, bảng giá + form nằm ngay sau video.
            Máy tính: bảng giá + form ở cột phải, đứng yên khi cuộn. */}
        <div className="grid gap-4 lg:grid-cols-[1fr_420px] lg:items-start lg:gap-x-6">
          <div className="space-y-4 lg:col-start-1">
            <section className="rounded-3xl bg-white p-4 ring-1 ring-stone-200/80 sm:p-6">
              {page.logo ? (
                <div className="mb-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">Nhà phân phối</p>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={page.logo} alt={page.phanPhoi || "Logo công ty"} className="mt-1 h-12 w-auto max-w-[220px] object-contain" />
                </div>
              ) : page.phanPhoi ? (
                <p className="mb-2 text-xs text-stone-500">Phân phối bởi <b className="font-semibold text-stone-700">{page.phanPhoi}</b></p>
              ) : null}
              <h1 className="text-[26px] font-extrabold leading-tight tracking-tight text-stone-900 sm:text-4xl">{page.name}</h1>
              {page.tagline && <p className="mt-1.5 text-stone-600">{page.tagline}</p>}
              <dl className="mt-3 divide-y divide-stone-100 rounded-2xl bg-stone-50 px-3.5 text-sm ring-1 ring-stone-200/70">
                <div className="flex gap-3 py-2.5">
                  <dt className="w-24 shrink-0 font-semibold text-stone-500">Thể tích</dt>
                  <dd className="font-bold text-stone-900">{page.quyCach}</dd>
                </div>
                {page.badges.length > 0 && (
                  <div className="flex gap-3 py-2.5">
                    <dt className="w-24 shrink-0 font-semibold text-stone-500">Thành phần</dt>
                    <dd className="flex flex-wrap gap-1.5">
                      {page.badges.map((b) => (
                        <span key={b} className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-800 ring-1 ring-inset ring-brand-200">{b}</span>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
              <div className="mt-4 flex items-baseline gap-2">
                {bang.moc.some((m) => m.gia !== giaThapNhat) && <span className="text-sm text-stone-500">Chỉ từ</span>}
                <span className="text-3xl font-extrabold text-red-600">{dong(giaThapNhat)}</span>
                <span className="text-sm text-stone-500">/chai</span>
                {/* Chỉ gạch giá niêm yết khi thật sự cao hơn giá bán */}
                {bang.niemYet > giaThapNhat && <span className="ml-1 text-sm text-stone-400 line-through">{dong(bang.niemYet)}</span>}
              </div>
              <a href="#chon-goi" className="mt-3 inline-flex rounded-xl bg-gradient-to-r from-orange-500 to-red-500 px-5 py-3 font-extrabold text-white shadow-md shadow-orange-500/30 lg:hidden">Chọn số lượng & đặt mua ↓</a>
            </section>

            <VideoKetQua video={page.video} poster={images[0] ?? ""} />

            {images.length > 1 && (
              <div className="grid grid-cols-3 gap-2">
                {images.slice(0, 3).map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={src} src={src} alt={`${page.name} ảnh ${i + 1}`} loading="lazy" className="aspect-square w-full rounded-2xl bg-white object-cover ring-1 ring-stone-200/80" />
                ))}
              </div>
            )}
          </div>

          <div className="space-y-4 lg:sticky lg:top-16 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <KhungBanHang slug={page.slug} ten={page.shortName} quyCach={page.quyCach} bang={bang} />
          </div>

          <div className="space-y-4 lg:col-start-1">
            <HieuQua list={bang.ketQua} />
            <DanhGiaKhach list={bang.danhGia} />

            <section className="rounded-3xl bg-white p-4 ring-1 ring-stone-200/80 sm:p-6">
              {page.benefits.length > 0 && (
                <>
                  <h2 className="mb-3 text-lg font-extrabold text-stone-900">Công dụng</h2>
                  <ul className="mb-5 grid grid-cols-2 gap-2.5">
                    {page.benefits.map((b) => (
                      <li key={b.title} className="rounded-2xl bg-brand-50/60 p-3">
                        <span className="text-2xl" aria-hidden>{b.icon}</span>
                        <p className="mt-1 font-bold leading-snug text-stone-900">{b.title}</p>
                        {b.desc && <p className="mt-0.5 text-sm leading-snug text-stone-600">{b.desc}</p>}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {dungCho.length > 0 && (
                <>
                  <h3 className="font-bold text-stone-900">Dùng cho</h3>
                  <div className="mb-5 mt-2 flex flex-wrap gap-1.5">
                    {dungCho.map((c) => (
                      <span key={c} className="rounded-full bg-stone-100 px-3 py-1 text-sm text-stone-700">{c}</span>
                    ))}
                  </div>
                </>
              )}
              <h3 className="font-bold text-stone-900">Cách dùng</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-stone-700">
                {cachDung.length ? (
                  cachDung.map((c) => (
                    <li key={c} className="flex gap-2"><span className="text-brand-600">✔</span>{c}</li>
                  ))
                ) : (
                  <li>Theo hướng dẫn trên nhãn chai. Cần hỏi kỹ, bà con gọi hoặc nhắn Zalo Huyên Thọ.</li>
                )}
              </ul>
              {luuY.length > 0 && (
                <>
                  <h3 className="mt-5 font-bold text-stone-900">Lưu ý</h3>
                  <ul className="mt-2 space-y-1 text-sm text-stone-600">
                    {luuY.map((c) => <li key={c}>• {c}</li>)}
                  </ul>
                </>
              )}
              <dl className="mt-5 grid gap-1 border-t border-stone-100 pt-3 text-sm text-stone-600">
                {page.soDangKy && <div><dt className="inline font-semibold">{/BVTV/i.test(page.soDangKy) ? "Số đăng ký: " : "Số quyết định lưu hành: "}</dt><dd className="inline">{page.soDangKy}</dd></div>}
                {page.xuatXu && <div><dt className="inline font-semibold">Xuất xứ: </dt><dd className="inline">{page.xuatXu}</dd></div>}
                {page.phanPhoi && <div><dt className="inline font-semibold">Nhà phân phối: </dt><dd className="inline">{page.phanPhoi}</dd></div>}
                <div><dt className="inline font-semibold">Đại lý bán: </dt><dd className="inline">Huyên Thọ · {ZALO_PHONE_DISPLAY}</dd></div>
              </dl>
            </section>

            <section className="grid grid-cols-2 gap-2.5">
              {CAM_KET.map((c) => (
                <div key={c.title} className="rounded-2xl bg-white p-3.5 ring-1 ring-stone-200/80">
                  <span className="text-2xl" aria-hidden>{c.icon}</span>
                  <p className="mt-1 font-bold leading-snug text-stone-900">{c.title}</p>
                  <p className="mt-0.5 text-sm leading-snug text-stone-600">{c.desc}</p>
                </div>
              ))}
            </section>

            <section className="rounded-3xl bg-white p-4 text-center ring-1 ring-stone-200/80 sm:p-6">
              <p className="font-bold text-stone-900">Cần hỏi thêm trước khi mua?</p>
              <p className="mt-1 text-sm text-stone-600">Kỹ thuật Huyên Thọ tư vấn miễn phí cách dùng cho từng loại cây.</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <a href={TEL_URL} className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-brand-600 px-2 py-3 text-sm font-bold text-white sm:text-base">
                  <span aria-hidden>📞</span>{ZALO_PHONE_DISPLAY}
                </a>
                <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center whitespace-nowrap rounded-xl bg-zalo px-2 py-3 text-sm font-bold text-white sm:text-base">Nhắn Zalo</a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
