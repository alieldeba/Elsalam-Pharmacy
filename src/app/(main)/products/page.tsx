"use client";

import { getProducts } from "@/src/api/products";
const ProductCard = dynamic(() => import("@/src/components/ProductCard"));
import { useQuery } from "@tanstack/react-query";
import ProductsLoading from "@/src/components/loadings/ProductsLoading";
import { useSearchParams } from "next/navigation";
const Pagination = dynamic(() => import("@/src/components/Pagination"));
import { Button } from "@/src/components/ui/button";
import { Product } from "@/src/types";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

export default function Products() {
  // let urlParams: any = useSearchParams();

  // const { isFetching, data, isFetched } = useQuery({
  //   queryKey: ["products", urlParams.toString()],
  //   queryFn: async () => {
  //     if (urlParams) {
  //       // return getProducts(urlParams.toString());
  //       return await prisma.product.findMany();
  //     } else {
  //       return getProducts();
  //     }
  //   },
  // });

  const [products, setProducts] = useState([]);
  const [isFetching, setIsFetching] = useState(false);

  useEffect(() => {
    setIsFetching(true);
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
    setIsFetching(false);
  }, []);

  console.log(products);

  return (
    <>
      <main className="max-w-screen-xl px-8 m-auto">
        <div className="grid gap-1 pt-5 mb-12">
          <h1 className="font-bold tracking-tight text-2xl md:text-3xl">
            المنتجات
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
        {products.length > 0 && (
          <div className="flex gap-3 w-[150px] mb-6">
            <Button>فلتر</Button>
            <Button>ترتيب</Button>
          </div>
        )}
        {isFetching && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <ProductsLoading items={8} />
          </div>
        )}
        {products.length > 0 && (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product: Product) => (
                <ProductCard product={product} key={product.id} />
              ))}
            </div>
            {/* {products && <Pagination data={data} url="/products" />} */}
          </>
        )}
        {!isFetching && products.length === 0 && (
          <>
            <div className="py-8">
              <p className="font-bold text-center">
                لا يوجد منتجات الآن أعد المحاولة فى وقت لاحق
              </p>
            </div>
          </>
        )}
      </main>
    </>
  );
}
