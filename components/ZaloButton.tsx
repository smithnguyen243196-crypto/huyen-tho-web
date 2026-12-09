import { TEL_URL, ZALO_URL } from "@/lib/contact";

export function ZaloLink({
  className = "",
  children = "Gọi Zalo tư vấn",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={ZALO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700 ${className}`}
    >
      <span aria-hidden>💬</span>
      {children}
    </a>
  );
}

export default function FloatingContact() {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      <a
        href={TEL_URL}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-green-700 text-xl text-white shadow-lg transition hover:bg-green-800"
        aria-label="Gọi điện tư vấn"
      >
        📞
      </a>
      <a
        href={ZALO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 rounded-full bg-blue-600 px-4 py-3 font-semibold text-white shadow-lg transition hover:bg-blue-700"
      >
        <span aria-hidden>💬</span>
        <span>Zalo tư vấn</span>
      </a>
    </div>
  );
}
