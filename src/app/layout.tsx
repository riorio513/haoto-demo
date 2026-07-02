import type { Metadata } from "next";
import "./globals.css";
import { DemoProvider } from "@/lib/demoStore";

export const metadata: Metadata = {
  title: "葉音 -haoto- 体験版",
  description: "園芸の管理アシスタントツール（体験版）",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@500;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <DemoProvider>{children}</DemoProvider>
      </body>
    </html>
  );
}
