import Link from "next/link";
import { CROPS } from "@/lib/crops";
import { ZALO_URL } from "@/lib/contact";

const cropLinks = Object.entries(CROPS).map(([slug, label]) => ({ slug, label }));

export default function Header() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="text-xl font-bold text-green-800">
          🌾 Huyên Thọ
        </Link>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-base text-stone-700">
          <Link href="/san-pham" className="hover:text-green-700">
            Sản phẩm
          </Link>
          {cropLinks.map((crop) => (
            <Link key={crop.slug} href={`/quy-trinh/${crop.slug}`} className="hover:text-green-700">
              {crop.label}
            </Link>
          ))}
          <a
            href={ZALO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-blue-600 px-3 py-1 text-sm font-semibold text-white hover:bg-blue-700 sm:inline-block"
          >
            Zalo tư vấn
          </a>
        </nav>
      </div>
    </header>
  );
}
