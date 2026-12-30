"use client";

import { usePathname } from "next/navigation";

/** Ẩn phần con (menu, chân trang, nút Zalo nổi) trên trang bán hàng /mua/... và trang quét mã /qr/...: khách từ quảng cáo chỉ thấy sản phẩm. */
export default function AnTrenTrangBan({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/mua/") || pathname?.startsWith("/qr/")) return null;
  return <>{children}</>;
}
