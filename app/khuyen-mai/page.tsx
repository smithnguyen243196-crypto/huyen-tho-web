import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";
export const metadata: Metadata = { title: "Chương trình khuyến mãi" };
export default function Page() {
  return <ComingSoon title="Chương trình khuyến mãi" icon="🎁" text="Các chương trình ưu đãi dành cho bà con nông dân và đại lý." />;
}
