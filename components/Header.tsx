import Link from "next/link";
import { CROPS } from "@/lib/crops";

const cropLinks = Object.entries(CROPS).map(([slug, label]) => ({ slug, label }));

export default function Header() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="text-lg font-bold text-green-800">
          🌾 Huyên Thọ
        </Link>
        <nav className="flex flex-wrap items-center gap-4 text-sm text-stone-700">
          <Link href="/san-pham" className="hover:text-green-700">
            Sản phẩm
          </Link>
          <span className="text-stone-300">|</span>
          <span className="text-stone-500">Quy trình:</span>
          {cropLinks.map((crop) => (
            <Link
              key={crop.slug}
              href={`/quy-trinh/${crop.slug}`}
              className="hover:text-green-700"
            >
              {crop.label}
            </Link>
          ))}
          <span className="text-stone-300">|</span>
          <Link href="/noi-bo" className="font-medium hover:text-green-700">
            Nội bộ
          </Link>
        </nav>
      </div>
    </header>
  );
}
