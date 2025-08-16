import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "إنشاء حساب",
  description:
    "إنشاء حساب فى تسوق. إنشئ حسابك الان لتتمتع بجميع مزايا الموقع و بدأ بيع و شراء المنتجات",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
