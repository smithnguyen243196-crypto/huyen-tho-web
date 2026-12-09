import Link from "next/link";
import type { Product } from "@/lib/notion/types";
import { formatPrice, productTypeColor } from "@/lib/format";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/san-pham/${product.id}`}
      className="group flex flex-col rounded-2xl bg-white p-3 ring-1 ring-stone-200/70 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-900/5 hover:ring-brand-300 sm:p-4"
    >
      <div className="mb-3 flex min-h-6 flex-wrap gap-1">
        {product.productType && (
          <span
            className={`rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${productTypeColor(product.productType)}`}
          >
            {product.productType}
          </span>
        )}
      </div>
      <div className="mb-3 flex h-28 items-center justify-center rounded-xl bg-stone-50 sm:h-32">
        {product.images[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain p-2 transition duration-300 group-hover:scale-105"
          />
        ) : (
          <span className="text-3xl opacity-60">🧪</span>
        )}
      </div>
      <h3 className="mb-1 line-clamp-2 text-sm font-bold uppercase leading-snug tracking-tight text-stone-900 group-hover:text-brand-700">
        {product.name}
      </h3>
      {product.crops.length > 0 && (
        <p className="mb-2 line-clamp-1 text-xs text-stone-500">{product.crops.join(" · ")}</p>
      )}
      <div className="mt-auto text-sm font-semibold text-brand-700">{formatPrice(product.price)}</div>
    </Link>
  );
}
