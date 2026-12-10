import { TEL_URL, ZALO_URL } from "@/lib/contact";

function ChatIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.8-.8L3 20l1.1-4.1A8 8 0 0 1 3 11.5 8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5Z" />
    </svg>
  );
}

function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

export function ZaloLink({
  className = "",
  children = "Nhắn Zalo tư vấn",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={ZALO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-zalo px-6 py-3 font-semibold text-white shadow-lg shadow-zalo/20 transition hover:brightness-110 ${className}`}
    >
      <ChatIcon />
      {children}
    </a>
  );
}

export default function FloatingContact() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 sm:inset-x-auto sm:bottom-6 sm:right-6">
      {/* Điện thoại: thanh cố định dưới đáy */}
      <div className="grid grid-cols-2 gap-2 border-t border-stone-200 bg-white/95 p-2 backdrop-blur sm:hidden">
        <a href={TEL_URL} className="flex items-center justify-center gap-2 rounded-xl bg-brand-600 py-3 font-semibold text-white">
          <PhoneIcon /> Gọi ngay
        </a>
        <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-zalo py-3 font-semibold text-white">
          <ChatIcon /> Zalo tư vấn
        </a>
      </div>
      {/* Máy tính: nút nổi */}
      <div className="hidden flex-col items-end gap-3 sm:flex">
        <a href={TEL_URL} aria-label="Gọi điện tư vấn" className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg transition hover:bg-brand-700">
          <PhoneIcon />
        </a>
        <a href={ZALO_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-zalo px-5 py-3 font-semibold text-white shadow-xl shadow-zalo/25 transition hover:brightness-110">
          <ChatIcon /> Zalo tư vấn
        </a>
      </div>
    </div>
  );
}
