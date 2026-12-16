import Image from "next/image";
import Link from "next/link";
import { NAV } from "@/lib/nav";
import { TEL_URL, ZALO_PHONE_DISPLAY, ZALO_URL } from "@/lib/contact";

export default function Footer() {
  return (
    <footer className="border-t border-brand-100 bg-brand-50 pb-28 text-stone-600 sm:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <Image src="/logo.png" alt="Huyên Thọ" width={1200} height={317} className="mb-4 h-10 w-auto" />
          <p className="text-sm leading-relaxed text-stone-600">
            Vật tư nông nghiệp và tư vấn kỹ thuật canh tác cho bà con nông dân và đại lý.
          </p>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-700">Danh mục</div>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-brand-700">{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-700">Liên hệ</div>
          <a href={TEL_URL} className="mb-2 block text-2xl font-bold text-stone-900">
            {ZALO_PHONE_DISPLAY}
          </a>
          <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-brand-700">
            Nhắn Zalo để được tư vấn miễn phí →
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl justify-between border-t border-brand-100 px-4 pt-6 text-xs text-stone-500 sm:px-6">
        <span>© {new Date().getFullYear()} Huyên Thọ</span>
        <Link href="/noi-bo" className="hover:text-brand-700">Khu vực nhân viên</Link>
      </div>
    </footer>
  );
}
