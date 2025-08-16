"use client";

import DashboardAside from "@/src/components/DashboardAside";
import Loading from "@/src/components/Loading";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/src/components/ui/alert-dialog";
import { Button } from "@/src/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/src/components/ui/dialog";
import { axiosAuth, http } from "@/src/lib/axios";
import { egp } from "@/src/lib/utils";
import { Product } from "@/src/types";
import { StarFilledIcon } from "@radix-ui/react-icons";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Eye, Scan, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

export default function DashboardProducts() {
  const [productId, setProductId] = useState("");

  const { data, refetch, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      return await axiosAuth
        .get("/products?limit=9999&sort=quantity")
        .then((res) => res.data.data)
        .catch((err) => console.log(err));
    },
  });

  const { mutate: deleteProduct } = useMutation(async (productId: string) => {
    return await axiosAuth
      .delete(`/products/${productId}`)
      .then(() => {
        toast.success("تم حذف المنتج بنجاح");
        refetch();
      })
      .catch((err) => toast.error(err.message));
  });

  return (
    <main className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <DashboardAside active="products" />
      <AlertDialog>
        <div className="flex flex-col">
          <section className="flex justify-between items-center px-6 py-5">
            <h3 className="text-xl font-bold">عدد المنتجات {data?.length}</h3>
            <Link href="/dashboard/products/new">
              <Button className="gap-2">إضافة منتج</Button>
            </Link>
          </section>
          {data?.length > 0 && !isLoading ? (
            <main className="flex flex-1 flex-col gap-4 px-4 lg:gap-6 lg:px-6">
              <div className="flex flex-1 flex-col gap-4">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {data?.map((product: Product) => (
                    <div
                      className="border border-muted bg-background text-card-foreground shadow-sm h-full overflow-hidden rounded-sm relative"
                      key={product._id}
                    >
                      <div
                        className={`flex items-center gap-1 text-white absolute top-3 right-3 rounded-full ${
                          +product.averageRating.toFixed(1) >= 4
                            ? "bg-green-600"
                            : +product.averageRating.toFixed(1) >= 3
                            ? "bg-orange-600"
                            : "bg-red-600"
                        } py-1 px-2`}
                      >
                        <span className="text-sm font-bold">
                          {product.averageRating.toFixed(1)}
                        </span>
                        <StarFilledIcon width={13} height={13} />
                      </div>
                      <Link href={`/products/${product.slug}`}>
                        {product.imageCover ? (
                          <Image
                            className="mb-3 object-cover w-full bg-muted text-foreground h-auto"
                            src={product.imageCover}
                            alt="صورة المنتج"
                            width={300}
                            height={250}
                          />
                        ) : (
                          <div className="w-full h-[250px] bg-muted mb-3 relative">
                            <Image
                              className="mb-3 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none"
                              src="/imageIcon.svg"
                              alt="product image"
                              width={50}
                              height={50}
                              draggable="false"
                            />
                          </div>
                        )}
                        <div className="px-4 flex flex-col gap-2">
                          <h3 className="text-xl font-semibold tracking-tight line-clamp-1">
                            {product.title}
                          </h3>
                          <p className="text-lg line-clamp-2 text-muted-foreground">
                            {egp(product.price)}
                          </p>
                        </div>
                      </Link>
                      <div className="flex items-center p-4 gap-2">
                        <Link
                          href={`/dashboard/products/${product.slug}/edit`}
                          className="w-full"
                        >
                          <Button size="sm" className="w-full">
                            تعديل
                          </Button>
                        </Link>
                        <div className="flex w-full items-center gap-1.5 sm:flex-row sm:justify-between">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="secondary"
                                size="sm"
                                className="w-full"
                              >
                                <Eye size={20} strokeWidth={1.25} />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="p-0 m-0 w-full sm:max-w-[800px] h-[600px] sm:h-[432.7px]">
                              <Link
                                href={`products/${product.slug}`}
                                className="absolute left-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
                              >
                                <Scan size={16} strokeWidth={1.5} />
                              </Link>
                              <main className="flex flex-col sm:flex-row justify-between rounded-r">
                                <div className="w-full sm:w-[45%] h-[300px] sm:h-full bg-muted rounded-sm">
                                  <Image
                                    src={product.imageCover}
                                    alt={product.title}
                                    width="0"
                                    height="0"
                                    sizes="100vw"
                                    className="w-full h-full object-cover rounded-r"
                                  />
                                </div>
                                <div className="py-10 px-10 w-full sm:w-[55%]">
                                  <h1 className="line-clamp-2 text-2xl font-bold">
                                    {product.title}
                                  </h1>
                                  <p className="text-lg line-clamp-2 text-muted-foreground">
                                    {egp(product.price)}
                                  </p>
                                  <div className="flex gap-1 py-1">
                                    {[...new Array(5)].map((_, index) => (
                                      <Star
                                        size={16}
                                        strokeWidth={1.25}
                                        key={index}
                                        className={`${
                                          product.averageRating >= index + 1
                                            ? "stroke-yellow fill-yellow"
                                            : "stroke-accent fill-accent"
                                        }`}
                                      />
                                    ))}
                                  </div>
                                  <p className="text-sm line-clamp-2 text-muted-foreground">
                                    {product.quantity == 0
                                      ? "لا يوجد قطع متوفرة."
                                      : product.quantity == 1
                                      ? product.quantity + " قطعة متوفرة"
                                      : product.quantity + " قطع متوفرة"}
                                  </p>
                                  <p className="line-clamp-4 text-base text-muted-foreground pt-3 sm:pt-12">
                                    {product.description}
                                  </p>
                                </div>
                              </main>
                            </DialogContent>
                          </Dialog>
                        </div>
                        <AlertDialogTrigger asChild>
                          <Button
                            size="sm"
                            className="w-full"
                            variant="destructive"
                            onClick={() => setProductId(product._id)}
                          >
                            حذف
                          </Button>
                        </AlertDialogTrigger>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="flex justify-start">
                    هل أنت متأكد ؟
                  </AlertDialogTitle>
                  <AlertDialogDescription className="text-right rtl">
                    هذا القرار سوف يؤدى الى حذف هذا المنتج بالكامل بجميع بياناته
                    ولا يمكن الرجوع فى هذا القرار فيما بعد.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className="block gap-2 justify-end">
                  <AlertDialogAction
                    onClick={() => deleteProduct(productId)}
                    className="ml-2"
                  >
                    متابعة
                  </AlertDialogAction>
                  <AlertDialogCancel>إلغاء</AlertDialogCancel>
                </AlertDialogFooter>
              </AlertDialogContent>
            </main>
          ) : (
            <main className="flex flex-1 flex-col gap-4 px-4 lg:gap-6 lg:px-6">
              <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
                {isLoading ? (
                  <Loading />
                ) : (
                  <div className="flex flex-col items-center gap-1 text-center">
                    <h3 className="text-2xl font-bold tracking-tight">
                      ليس لديك اى منتجات معروضة بعد
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      تستطيع الآن البدء فى نشر المنتجات و بيعها بكل سهولة و أمان
                    </p>

                    <Button className="mt-4">
                      <Link href="/dashboard/products/new">أضف منتجك الآن</Link>
                    </Button>
                  </div>
                )}
              </div>
            </main>
          )}
        </div>
      </AlertDialog>
    </main>
  );
}
