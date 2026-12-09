import Link from "next/link";
import type { Product } from "@/lib/notion/types";
import { formatPrice, productTypeColor } from "@/lib/format";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/san-pham/${product.id}`}
      className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-900/5"
    >
      <div className="flex h-40 items-center justify-center bg-stone-100">
        {product.images[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-4xl">🧪</span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        {product.productType && (
          <span
            className={`w-fit rounded-full px-2 py-0.5 text-xs font-medium ${productTypeColor(
              product.productType
            )}`}
          >
            {product.productType}
          </span>
        )}
        <h3 className="font-medium text-stone-900">{product.name}</h3>
        <div className="flex flex-wrap gap-1">
          {product.crops.map((crop) => (
            <span
              key={crop}
              className="rounded bg-stone-100 px-1.5 py-0.5 text-xs text-stone-600"
            >
              {crop}
            </span>
          ))}
        </div>
        <div className="mt-auto pt-1 font-semibold text-brand-800">
          {formatPrice(product.price)}
        </div>
      </div>
    </Link>
  );
}
