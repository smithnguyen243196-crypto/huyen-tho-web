import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPublicProducts } from "@/lib/notion/queries";
import { companiesFrom, initials } from "@/lib/companies";
import PageHero from "@/components/PageHero";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Công ty",
  description: "Các công ty thuốc bảo vệ thực vật và phân bón mà Huyên Thọ là đại lý phân phối.",
};

export default async function CongTyPage() {
  const companies = companiesFrom(await getPublicProducts());

  return (
    <main className="flex-1 bg-[#f6f5f1]">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <PageHero title="Công ty đối tác">
          Huyên Thọ là đại lý phân phối sản phẩm của nhiều công ty. Bấm vào logo để xem sản phẩm của
          từng công ty, xếp theo công dụng.
        </PageHero>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {companies.map((c) => (
            <Link
              key={c.slug}
              href={`/cong-ty/${c.slug}`}
              className="group flex flex-col items-center rounded-2xl bg-white p-5 text-center ring-1 ring-stone-200/70 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-900/5 hover:ring-brand-300"
            >
              <div className="mb-4 flex h-20 w-full items-center justify-center">
                {c.logo ? (
                  <Image src={c.logo} alt={c.name} width={200} height={80} unoptimized={c.logo.endsWith(".svg")} className="max-h-20 w-auto object-contain transition group-hover:scale-105" />
                ) : (
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-lg font-extrabold text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
                    {initials(c.name)}
                  </span>
                )}
              </div>
              <div className="text-sm font-bold uppercase text-stone-900">{c.name}</div>
              <div className="text-xs text-stone-500">{c.count} sản phẩm</div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
