import { getProductBySlug, getProducts } from "@/src/api/products";
import React from "react";

// export async function generateMetadata({
//   params,
// }: {
//   params: { slug: string };
// }) {
//   const product = await getProductBySlug(params.slug);
//   return {
//     title: product.title,
//     description: product.description,
//     openGraph: {
//       images: product.imageCover,
//     },
//   };
// }

type productData = {
  _id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  category: {
    name: string;
    slug: string;
  };
};

export async function generateStaticParams() {
  const products: any = await getProducts();

  return products.data.map((product: productData) => product.slug);
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
