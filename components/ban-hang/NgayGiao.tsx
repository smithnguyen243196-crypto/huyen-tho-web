"use client";

import { useSyncExternalStore } from "react";
import { ngayGiaoDuKien } from "@/lib/ban-hang/gia";

const khongDoi = () => () => {};

/** Ngày giao dự kiến (hôm nay + 3 đến + 5 ngày), tính theo đồng hồ của khách. */
export default function NgayGiao({ truoc = "" }: { truoc?: string }) {
  const ngay = useSyncExternalStore(khongDoi, () => ngayGiaoDuKien(), () => "");
  return <>{ngay ? `${truoc}${ngay}` : "3–5 ngày sau khi đặt"}</>;
}
