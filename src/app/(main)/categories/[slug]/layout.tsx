import { getCategories, getCategoryBySlug } from "@/src/api/categories";
import React from "react";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const category = await getCategoryBySlug(params.slug);

  return {
    title: `منتجات ${category.name}`,
    description: category.description,
    openGraph: {
      images: category.image,
    },
  };
}

type categoryData = {
  _id: string;
  name: string;
  slug: string;
};

export async function generateStaticParams() {
  const categories: categoryData[] = await getCategories();

  return categories.map((category: categoryData) => category._id);
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
