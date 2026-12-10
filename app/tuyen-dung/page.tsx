import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";
export const metadata: Metadata = { title: "Tuyển dụng" };
export default function Page() {
  return <ComingSoon title="Tuyển dụng" icon="🤝" text="Cơ hội làm việc cùng Huyên Thọ: kỹ thuật viên, nhân viên bán hàng, giao hàng." />;
}
