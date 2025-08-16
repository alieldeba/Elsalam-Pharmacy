"use client";

import { getProductsByCategory } from "@/src/api/products";
const ProductCard = dynamic(() => import("@/src/components/ProductCard"));
import { useQuery } from "@tanstack/react-query";
const ProductsLoading = dynamic(
  () => import("@/src/components/loadings/ProductsLoading"),
);
import { getCategoryBySlug } from "@/src/api/categories";
const Pagination = dynamic(() => import("@/src/components/Pagination"));
import { useSearchParams } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import { Product } from "@/src/types";
import dynamic from "next/dynamic";

export default function ProductCategory({
  params,
}: {
  params: { slug: string };
}) {
  let urlParams: any = useSearchParams();

  const products = useQuery({
    queryKey: ["products", params.slug, urlParams.toString()],
    queryFn: () => getProductsByCategory(params.slug, urlParams.toString()),
  });

  const category = useQuery({
    queryKey: ["category", params.slug],
    queryFn: () => getCategoryBySlug(params.slug),
  });

  return (
    <>
      <main className="max-w-screen-xl px-8 m-auto">
        <div className="grid gap-1 pt-5 mb-12">
          <h1 className="font-bold tracking-tight text-2xl md:text-3xl">
            {category.data && category.data.name}
          </h1>
          <h2
            className="text-muted-foreground text-base"
            style={{
              display: "inline-block",
              verticalAlign: "top",
              textDecoration: "inherit",
              maxWidth: "506px",
            }}
          >
            إشترى اى منتج دلوقتى من الموقع بسهولة منغير اى صعوبة
          </h2>
        </div>
        {products.data?.data?.length > 0 && (
          <div className="flex gap-3 w-[150px] mb-6">
            <Button>فلتر</Button>
            <Button>ترتيب</Button>
          </div>
        )}

        {products.isLoading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <ProductsLoading items={8} />
          </div>
        )}
        {products.data?.data?.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.data.data.map((product: Product) => (
              <ProductCard product={product} key={product._id} />
            ))}
          </div>
        ) : (
          <div className="py-8">
            <p className="font-bold text-center">
              لا يوجد منتجات الآن أعد المحاولة فى وقت لاحق
            </p>
          </div>
        )}
        {products.data && (
          <Pagination data={products.data} url={`/categories/${params.slug}`} />
        )}
      </main>
    </>
  );
}
