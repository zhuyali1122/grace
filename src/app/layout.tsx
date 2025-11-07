import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grace - 投资标的全流程管理工具",
  description: "管理投资标的的全流程工具",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}



