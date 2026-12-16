import { ZaloLink } from "./ZaloButton";
import PageHero from "./PageHero";

export default function ComingSoon({ title, text, icon }: { title: string; text: string; icon: string }) {
  return (
    <main className="flex-1 bg-[#f6f5f1]">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <PageHero title={title}>{text}</PageHero>
        <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl bg-white p-10 text-center ring-1 ring-stone-200/70">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-3xl">{icon}</div>
          <p className="mb-6 text-stone-600">Nội dung đang được cập nhật. Bà con cần thông tin ngay, nhắn Zalo cho Huyên Thọ nhé.</p>
          <ZaloLink />
        </div>
      </div>
    </main>
  );
}
