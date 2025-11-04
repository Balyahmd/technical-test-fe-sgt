import type { Metadata } from "next";
// import { Inter } from "next/font/google";
import "./globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";

// const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
   title: "Stock Wise - Dasboard Product",
  description: "Technical Test Frontend Developer - Summit Global Teknologi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AntdRegistry>{children}</AntdRegistry>
      </body>
    </html>
  );
}
