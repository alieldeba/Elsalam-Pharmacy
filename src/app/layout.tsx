import { Analytics } from "@vercel/analytics/react";

import "./globals.css";
import type { Metadata } from "next";
import { Cairo } from "next/font/google";
const ReactQueryProvider = dynamic(() => import("./ReactQueryProvider"));
import { Toaster } from "../components/ui/toaster";
import { ThemeProvider } from "@/src/components/theme-provider";
import dynamic from "next/dynamic";

const cairo = Cairo({
  weight: ["400", "500", "600", "700"],
  subsets: ["arabic"],
});

export const metadata: Metadata = {
  title: "الصفحة الرئيسية",
  description:
    "ابدأ متجرًا إلكترونيًا اليوم وابدأ الربح! لدينا كل ما تحتاجه لبدء متجر إلكتروني ناجح. لدينا مجموعة واسعة من المنتجات من المنتجات الفاخرة إلى المنتجات الرخيصة. لدينا أيضًا مجموعة متنوعة من العلامات التجارية من العلامات التجارية الشهيرة إلى العلامات التجارية المستقلة.",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${cairo.className} bg-background text-foreground scrollbar-light`}
      >
        <ReactQueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Toaster />
          </ThemeProvider>
        </ReactQueryProvider>
        <Analytics />
      </body>
    </html>
  );
}
