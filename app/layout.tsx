import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Providers from "@/components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Little Joy Studio | Tiny beaded flowers & hand-painted keepsakes",
  description:
    "Petite beaded bouquets, individual flower stems and hand-painted perfume bottles, made with love. ช่อดอกไม้ลูกปัดจิ๋ว และขวดน้ำหอมเพ้นท์มือ",
};

export const viewport: Viewport = {
  themeColor: "#F1E9DF",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Jost:wght@400;500;600&family=Noto+Sans+Thai:wght@400;500;700&family=Noto+Serif+Thai:wght@500;600;700&family=Pacifico&family=Sriracha&display=swap"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
