"use client";

import { usePathname } from "next/navigation";

/** Ẩn phần con (menu, chân trang, nút Zalo nổi) trên trang bán hàng /mua/...: khách từ quảng cáo chỉ thấy sản phẩm. */
export default function AnTrenTrangBan({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/mua/")) return null;
  return <>{children}</>;
}
