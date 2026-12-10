import Link from "next/link";
import { notFound } from "next/navigation";
import { cropLabelFromSlug, CROPS } from "@/lib/crops";
import { getGrowthStages, getProcessItemMap, getPublicProducts } from "@/lib/notion/queries";

export const revalidate = 600;

export function generateStaticParams() {
  return Object.keys(CROPS).map((cayTrong) => ({ cayTrong }));
}

const INTERVENTION_COLORS: Record<string, string> = {
  "Trừ sâu": "bg-red-100 text-red-800",
  "Trừ bệnh": "bg-blue-100 text-blue-800",
  "Trừ cỏ": "bg-yellow-100 text-yellow-800",
  "Dinh dưỡng - kích thích": "bg-brand-100 text-brand-800",
  Khác: "bg-stone-100 text-stone-800",
};

export default async function QuyTrinhCayTrongPage({
  params,
}: {
  params: Promise<{ cayTrong: string }>;
}) {
  const { cayTrong } = await params;
  const cropLabel = cropLabelFromSlug(cayTrong);
  if (!cropLabel) {
    notFound();
  }

  const [stages, processItemMap, productMap] = await Promise.all([
    getGrowthStages(cropLabel),
    getProcessItemMap(),
    getPublicProducts().then((ps) => new Map(ps.map((p) => [p.id, p]))),
  ]);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
      <h1 className="mb-1 text-xl font-semibold text-stone-900">
        Quy trình sử dụng trên {cropLabel}
      </h1>
      <p className="mb-8 text-sm text-stone-600">
        Theo dõi từng giai đoạn sinh trưởng và sản phẩm khuyến cáo tương ứng.
      </p>

      {stages.length === 0 && (
        <p className="text-sm text-stone-500">
          Chưa có dữ liệu giai đoạn cho cây trồng này trong Notion.
        </p>
      )}

      <ol className="space-y-6 border-l-2 border-brand-200 pl-6">
        {stages.map((stage) => {
          const items = stage.processItemIds
            .map((itemId) => processItemMap.get(itemId))
            .filter((item): item is NonNullable<typeof item> => Boolean(item))
            .sort((a, b) => (a.orderInStage ?? 0) - (b.orderInStage ?? 0));

          return (
            <li key={stage.id} className="relative">
              <span className="absolute -left-[29px] top-1 h-3 w-3 rounded-full bg-brand-600" />
              <h2 className="font-semibold text-stone-900">
                {stage.name}
                {(stage.nssStart !== null || stage.nssEnd !== null) && (
                  <span className="ml-2 text-sm font-normal text-stone-500">
                    ({stage.nssStart ?? "?"} → {stage.nssEnd ?? "?"} ngày sau sạ/trồng)
                  </span>
                )}
              </h2>
              {stage.goal && <p className="mt-1 text-sm text-stone-600">{stage.goal}</p>}

              {items.length > 0 && (
                <ul className="mt-3 space-y-3">
                  {items.map((item) => {
                    const products = item.recommendedProductIds
                      .map((productId) => productMap.get(productId))
                      .filter((p): p is NonNullable<typeof p> => Boolean(p));

                    return (
                      <li
                        key={item.id}
                        className="rounded-2xl border border-stone-200 bg-white p-3"
                      >
                        <div className="mb-1 flex flex-wrap items-center gap-2">
                          {item.interventionType && (
                            <span
                              className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                                INTERVENTION_COLORS[item.interventionType] ??
                                "bg-stone-100 text-stone-800"
                              }`}
                            >
                              {item.interventionType}
                            </span>
                          )}
                          <span className="text-sm font-medium text-stone-900">
                            {item.name}
                          </span>
                        </div>
                        {item.usageTiming && (
                          <p className="text-sm text-stone-600">{item.usageTiming}</p>
                        )}
                        {item.dosage && (
                          <p className="text-sm text-stone-500">Liều lượng: {item.dosage}</p>
                        )}
                        {products.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {products.map((product) => (
                              <Link
                                key={product.id}
                                href={`/san-pham/${product.id}`}
                                className="rounded-full border border-brand-600 px-2 py-0.5 text-xs text-brand-700 hover:bg-brand-50"
                              >
                                {product.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ol>
    </main>
  );
}
