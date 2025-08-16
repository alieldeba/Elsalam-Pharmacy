import { getCategories, getCategoryBySlug } from "@/src/api/categories";
import type { Metadata } from "next";

type categoryData = {
  _id: string;
  name: string;
  slug: string;
};

export const metadata: Metadata = {
  title: "جميع المنتجات",
  description:
    "تسوق جميع المنتجات فى جميع الأصناف و بع و اشترى اى منتج بسهولة فى هذا الموقع",
};

export async function generateStaticParams() {
  const categories: any = await getCategories();

  return categories.map((category: categoryData) => category.slug);
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
