"use client";

import { useState } from "react";

/** Ảnh sản phẩm; nếu link ảnh hỏng thì hiện biểu tượng thay thế. */
export default function SafeImg({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [broken, setBroken] = useState(false);
  if (broken) return <span className="text-3xl opacity-60">🧪</span>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" className={className} onError={() => setBroken(true)} />;
}
