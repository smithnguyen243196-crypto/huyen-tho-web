import Link from "next/link";
import {
  getCompanyProcesses,
  getProcessItemMap,
  getProductMap,
} from "@/lib/notion/queries";
import { formatPrice } from "@/lib/format";
import { logoutAction } from "./actions";

export const revalidate = 300;

export default async function NoiBoPage() {
  const [companyProcesses, processItemMap, productMap] = await Promise.all([
    getCompanyProcesses(),
    getProcessItemMap(),
    getProductMap(),
  ]);

  const byCompany = new Map<string, typeof companyProcesses>();
  for (const process of companyProcesses) {
    const key = process.company || "Khác";
    const list = byCompany.get(key) ?? [];
    list.push(process);
    byCompany.set(key, list);
  }

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-stone-900">
            Quy trình nội bộ theo công ty
          </h1>
          <p className="text-sm text-stone-600">
            Chỉ dành cho nhân viên — giá bán, mức ưu tiên bán và liều lượng theo từng công ty phân phối.
          </p>
        </div>
        <Link href="/noi-bo/quan-tri" className="rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700">
          Quản trị sản phẩm
        </Link>
        <Link href="/noi-bo/ban-hang" className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-brand-700 ring-1 ring-brand-300 hover:bg-brand-50">
          Giá & quà trang bán
        </Link>
        <form action={logoutAction}>
          <button type="submit" className="text-sm text-stone-500 hover:text-stone-800">
            Đăng xuất
          </button>
        </form>
      </div>

      {Array.from(byCompany.entries()).map(([company, processes]) => (
        <section key={company} className="mb-8">
          <h2 className="mb-3 text-lg font-semibold text-brand-800">{company}</h2>
          <div className="space-y-4">
            {processes.map((process) => {
              const items = process.processItemIds
                .map((id) => processItemMap.get(id))
                .filter((item): item is NonNullable<typeof item> => Boolean(item));
              const products = process.productIds
                .map((id) => productMap.get(id))
                .filter((p): p is NonNullable<typeof p> => Boolean(p));

              return (
                <div
                  key={process.id}
                  className="rounded-2xl border border-stone-200 bg-white p-4"
                >
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <h3 className="font-medium text-stone-900">{process.name}</h3>
                    {process.crops.map((crop) => (
                      <span
                        key={crop}
                        className="rounded bg-stone-100 px-2 py-0.5 text-xs text-stone-600"
                      >
                        {crop}
                      </span>
                    ))}
                  </div>

                  {items.length > 0 && (
                    <ul className="mb-3 space-y-1">
                      {items.map((item) => (
                        <li key={item.id} className="text-sm text-stone-700">
                          <span className="font-medium">{item.name}</span>
                          {item.dosage && <> — {item.dosage}</>}
                          {item.usageTiming && <> ({item.usageTiming})</>}
                        </li>
                      ))}
                    </ul>
                  )}

                  {products.length > 0 && (
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="text-stone-500">
                          <th className="pb-1 font-normal">Sản phẩm</th>
                          <th className="pb-1 font-normal">Giá bán</th>
                          <th className="pb-1 font-normal">Ưu tiên bán</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.map((product) => (
                          <tr key={product.id} className="border-t border-stone-100">
                            <td className="py-1">
                              <Link
                                href={`/san-pham/${product.id}`}
                                className="text-brand-700 hover:underline"
                              >
                                {product.name}
                              </Link>
                            </td>
                            <td className="py-1">{formatPrice(product.price)}</td>
                            <td className="py-1">{product.priority ?? "—"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}

      {companyProcesses.length === 0 && (
        <p className="text-sm text-stone-500">Chưa có dữ liệu Quy Trình Cty trong Notion.</p>
      )}
    </main>
  );
}
