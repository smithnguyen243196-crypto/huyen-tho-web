import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";
export const metadata: Metadata = { title: "Tin tức" };
export default function Page() {
  return <ComingSoon title="Tin tức nông nghiệp" icon="📰" text="Tổng hợp tin tức bảo vệ thực vật, thời tiết, dịch hại từ các báo nông nghiệp." />;
}
