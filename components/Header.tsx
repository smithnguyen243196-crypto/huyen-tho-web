import Image from "next/image";
import Link from "next/link";
import { NAV } from "@/lib/nav";
import { ZALO_URL } from "@/lib/contact";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0" aria-label="Huyên Thọ - Trang chủ">
          <Image src="/logo.png" alt="Huyên Thọ - Vật tư nông nghiệp" width={1200} height={317} priority className="h-9 w-auto xl:h-10" />
        </Link>

        <nav className="hidden items-center text-[13px] font-semibold uppercase tracking-wide text-stone-700 lg:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-2.5 py-2 transition hover:bg-brand-50 hover:text-brand-700 xl:px-3">
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={ZALO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden shrink-0 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 xl:inline-block"
        >
          Tư vấn miễn phí
        </a>

        {/* Menu điện thoại */}
        <details className="group relative lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-stone-200 px-3 py-2 text-sm font-semibold text-stone-700 [&::-webkit-details-marker]:hidden">
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden>
              <path fillRule="evenodd" d="M2 4.75A.75.75 0 0 1 2.75 4h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 4.75Zm0 5A.75.75 0 0 1 2.75 9h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 9.75Zm0 5a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
            </svg>
            Menu
          </summary>
          <nav className="absolute right-0 top-12 w-64 overflow-hidden rounded-2xl border border-stone-200 bg-white py-2 shadow-2xl shadow-brand-900/10">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="block px-5 py-3 font-medium text-stone-800 hover:bg-brand-50 hover:text-brand-700">
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
