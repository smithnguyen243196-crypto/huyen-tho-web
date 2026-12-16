"use client";

import { usePathname } from "next/navigation";

/** Ẩn phần con trên trang bán hàng /mua/... (trang đó có thanh đặt hàng riêng). */
export default function AnTrenTrangBan({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/mua/")) return null;
  return <>{children}</>;
}
