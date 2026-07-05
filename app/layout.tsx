import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "esg.id.vn — Tìm chuyên gia ESG tại Việt Nam",
  description:
    "Mạng lưới chuyên gia ESG được xác minh tại Việt Nam. Kết nối doanh nghiệp với chuyên gia môi trường, xã hội và quản trị phù hợp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
