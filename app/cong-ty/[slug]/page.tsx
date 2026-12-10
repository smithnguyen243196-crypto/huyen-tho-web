import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicProducts } from "@/lib/notion/queries";
import { companiesFrom, initials } from "@/lib/companies";
import ProductBrowser from "@/components/ProductBrowser";
import { toCard } from "@/lib/card";

export const revalidate = 600;
// Không tạo sẵn lúc build; trang tạo ở lần xem đầu rồi lưu lại (làm mới sau 10 phút hoặc khi lưu ở trang quản trị).
export async function generateStaticParams() {
  return [];
}

type Params = { params: Promise<{ slug: string }> };

async function load(slug: string) {
  const products = await getPublicProducts();
  const company = companiesFrom(products).find((c) => c.slug === slug);
  if (!company) return null;
  return {
    company,
    products: products.filter((p) => p.distributor === company.name).map(toCard),
  };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const data = await load((await params).slug);
  return data ? { title: data.company.name, description: `Sản phẩm ${data.company.name} do Huyên Thọ phân phối.` } : {};
}

export default async function CongTyDetailPage({ params }: Params) {
  const data = await load((await params).slug);
  if (!data) notFound();
  const { company, products } = data;

  return (
    <main className="flex-1 bg-[#f6f5f1]">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
        <nav className="mb-6 text-sm text-stone-500">
          <Link href="/cong-ty" className="hover:text-brand-700">Công ty</Link>
          <span className="text-stone-900"> / {company.name}</span>
        </nav>
        <div className="mb-8 flex items-center gap-5 rounded-3xl bg-white p-6 ring-1 ring-stone-200/70">
          {company.logo ? (
            <Image src={company.logo} alt={company.name} width={200} height={80} unoptimized={company.logo.endsWith(".svg")} className="max-h-16 w-auto object-contain" />
          ) : (
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-lg font-extrabold text-white">
              {initials(company.name)}
            </span>
          )}
          <div>
            <h1 className="text-2xl font-bold uppercase tracking-tight text-stone-900 sm:text-3xl">{company.name}</h1>
            <p className="text-stone-500">{company.count} sản phẩm, xếp theo công dụng</p>
          </div>
        </div>
        <ProductBrowser products={products} defaultGroup="type" hideCompanyFilter />
      </div>
    </main>
  );
}
