import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/ZaloButton";
import { SITE_URL } from "@/lib/contact";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Huyên Thọ - Thuốc BVTV & tư vấn kỹ thuật cho bà con",
    template: "%s | Huyên Thọ",
  },
  description:
    "Tra cứu sản phẩm bảo vệ thực vật, công dụng, cách dùng và quy trình chăm sóc lúa, sầu riêng, xoài. Tư vấn miễn phí qua Zalo.",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Huyên Thọ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-stone-50 text-stone-900">
        <Header />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
