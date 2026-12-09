import Image from "next/image";
import Link from "next/link";
import { CROPS } from "@/lib/crops";
import { ZALO_URL } from "@/lib/contact";

const cropLinks = Object.entries(CROPS).map(([slug, label]) => ({ slug, label }));

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0" aria-label="Huyên Thọ - Trang chủ">
          <Image src="/logo.png" alt="Huyên Thọ - Vật tư nông nghiệp" width={1200} height={317} priority className="h-9 w-auto sm:h-10" />
        </Link>
        <nav className="hidden items-center gap-1 text-[15px] font-medium text-stone-600 md:flex">
          <Link href="/san-pham" className="rounded-full px-3 py-2 transition hover:bg-brand-50 hover:text-brand-700">
            Sản phẩm
          </Link>
          {cropLinks.map((crop) => (
            <Link
              key={crop.slug}
              href={`/quy-trinh/${crop.slug}`}
              className="rounded-full px-3 py-2 transition hover:bg-brand-50 hover:text-brand-700"
            >
              {crop.label}
            </Link>
          ))}
        </nav>
        <a
          href={ZALO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 sm:inline-block"
        >
          Tư vấn miễn phí
        </a>
      </div>
      <nav className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-3 text-sm font-medium md:hidden">
        <Link href="/san-pham" className="shrink-0 rounded-full bg-brand-50 px-3 py-1.5 text-brand-800">
          Sản phẩm
        </Link>
        {cropLinks.map((crop) => (
          <Link
            key={crop.slug}
            href={`/quy-trinh/${crop.slug}`}
            className="shrink-0 rounded-full border border-stone-200 px-3 py-1.5 text-stone-700"
          >
            {crop.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
