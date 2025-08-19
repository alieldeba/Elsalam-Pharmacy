"use client";

import { getProducts } from "@/src/api/products";
import { useQuery } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Button } from "./ui/button";
import { Product } from "@/src/types";
import axios from "axios";
const ProductCard = dynamic(() => import("./ProductCard"));
const ProductsLoading = dynamic(() => import("./loadings/ProductsLoading"));

export default function FeaturedProducts() {
  const { isLoading, data } = useQuery({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      return await axios
        .get("http://localhost:3000/api/products")
        .then((res) => res.data);
    },
  });

  return (
    <section className="max-w-screen-xl min-h-[450px] mx-auto px-4 md:px-8">
      <div className="flex justify-between items-center my-5">
        <div className="flex flex-col leading-10 text-lg">
          <h2 className="text-xl sm:text-3xl text-white font-bold">
            المنتجات المميزة
          </h2>
          <p className="text-muted-foreground">
            إستكشف جميع المنتجات الأكثر مبيعاَ.
          </p>
        </div>
        <Button variant="ghost">
          <Link href="/products" className="flex gap-2 items-center">
            عرض الكل
            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="rotate-180"
              aria-hidden="true"
            >
              <path
                d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
                fill="currentColor"
                fillRule="evenodd"
                clipRule="evenodd"
              ></path>
            </svg>
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {isLoading && <ProductsLoading items={8} />}
        {data &&
          data.map((product: Product) => {
            return <ProductCard product={product} key={product.id} />;
          })}
      </div>
    </section>
  );
}
