import Link from "next/link";
import { TEL_URL, ZALO_PHONE_DISPLAY, ZALO_URL } from "@/lib/contact";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-stone-200 bg-white pb-24">
      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-8 text-sm text-stone-600 sm:grid-cols-2">
        <div>
          <div className="mb-2 text-base font-bold text-green-800">🌾 Huyên Thọ</div>
          <p>Thuốc bảo vệ thực vật và tư vấn kỹ thuật canh tác cho bà con nông dân và đại lý.</p>
        </div>
        <div className="space-y-1 sm:text-right">
          <div>
            Zalo / Điện thoại:{" "}
            <a href={TEL_URL} className="font-semibold text-green-800 hover:underline">
              {ZALO_PHONE_DISPLAY}
            </a>
          </div>
          <div>
            <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
              Nhắn Zalo để được tư vấn miễn phí
            </a>
          </div>
          <div>
            <Link href="/noi-bo" className="text-xs text-stone-400 hover:text-stone-600">
              Khu vực nhân viên
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
