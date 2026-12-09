import Image from "next/image";
import Link from "next/link";
import { CROPS } from "@/lib/crops";
import { TEL_URL, ZALO_PHONE_DISPLAY, ZALO_URL } from "@/lib/contact";

export default function Footer() {
  return (
    <footer className="mt-16 bg-brand-950 pb-28 text-brand-100 sm:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <Image src="/logo-trang.png" alt="Huyên Thọ" width={1200} height={317} className="mb-4 h-10 w-auto" />
          <p className="text-sm leading-relaxed text-brand-200/80">
            Vật tư nông nghiệp và tư vấn kỹ thuật canh tác cho bà con nông dân và đại lý.
          </p>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Tra cứu</div>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/san-pham" className="hover:text-white">Sản phẩm</Link>
            </li>
            {Object.entries(CROPS).map(([slug, label]) => (
              <li key={slug}>
                <Link href={`/quy-trinh/${slug}`} className="hover:text-white">Quy trình {label.toLowerCase()}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Liên hệ</div>
          <a href={TEL_URL} className="mb-2 block text-2xl font-bold text-white">
            {ZALO_PHONE_DISPLAY}
          </a>
          <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-white">
            Nhắn Zalo để được tư vấn miễn phí →
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl justify-between border-t border-white/10 px-4 pt-6 text-xs text-brand-200/60 sm:px-6">
        <span>© {new Date().getFullYear()} Huyên Thọ</span>
        <Link href="/noi-bo" className="hover:text-white">Khu vực nhân viên</Link>
      </div>
    </footer>
  );
}
