import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Dancing_Script, Playfair_Display, Roboto_Slab } from "next/font/google";
import "./globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { Suspense } from "react";
import MetaPixel from "@/components/ui/MetaPixel";

// Tất cả font đều có subset "vietnamese" (rule §4)
const body = Be_Vietnam_Pro({
  variable: "--font-body",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const heading = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const hand = Dancing_Script({
  variable: "--font-hand",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

/** Chữ slab trên vé (Ticket) */
const slab = Roboto_Slab({
  variable: "--font-ticket",
  subsets: ["latin", "vietnamese"],
  display: "swap",
  preload: false,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rô Studio – Chụp ảnh gia đình & em bé Đà Nẵng – Quảng Nam",
  description:
    "Rô Studio – phim trường chụp ảnh gia đình và em bé tại Đà Nẵng, Quảng Nam. Gói bé/thôi nôi 499K, gia đình và bé 699K, cá nhân 999K. Hỗ trợ trang phục cả nhà, không giới hạn file gốc.",
  keywords: ["Rô Studio", "chụp ảnh gia đình Đà Nẵng", "chụp ảnh em bé Đà Nẵng", "chụp ảnh thôi nôi", "studio Quảng Nam"],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Rô Studio",
    title: "Rô Studio – Phim trường gia đình & em bé số 1 Đà Nẵng – Quảng Nam",
    description: "Gói chụp rõ ràng 499K / 699K / 999K, trang phục tone-sur-tone cả nhà, không giới hạn file gốc. Đặt lịch ngay!",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Đại gia đình chụp ảnh áo dài tại Rô Studio" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#1f4d3a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${body.variable} ${heading.variable} ${hand.variable} ${slab.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Suspense fallback={null}>
          <AntdRegistry>{children}</AntdRegistry>
        </Suspense>
        <MetaPixel />
      </body>
    </html>
  );
}
