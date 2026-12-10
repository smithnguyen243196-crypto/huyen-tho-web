import Link from "next/link";
import type { Product } from "@/lib/notion/types";
import { productTypeColor } from "@/lib/format";
import SafeImg from "./SafeImg";

/** Thẻ sản phẩm: ảnh vuông phủ kín phần trên thẻ (ảnh đóng logo đều là ảnh vuông), nhãn công dụng nằm trên ảnh. */
export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/san-pham/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-stone-200/70 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-900/5 hover:ring-brand-300"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-stone-100">
        {product.images[0] ? (
          <SafeImg
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <span className="flex h-full items-center justify-center text-3xl opacity-60">🧪</span>
        )}
        {product.productType && (
          <span
            className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[11px] font-medium shadow-sm ring-1 ring-inset ${productTypeColor(product.productType)}`}
          >
            {product.productType}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="mb-1 line-clamp-2 text-sm font-bold uppercase leading-snug tracking-tight text-stone-900 group-hover:text-brand-700">
          {product.name}
        </h3>
        {product.crops.length > 0 && (
          <p className="mb-2 line-clamp-1 text-xs text-stone-500">{product.crops.join(" · ")}</p>
        )}
        <div className="mt-auto pt-1 text-sm font-semibold text-brand-700">Liên hệ báo giá</div>
      </div>
    </Link>
  );
}
