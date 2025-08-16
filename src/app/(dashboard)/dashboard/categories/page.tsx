"use client";

import DashboardAside from "@/src/components/DashboardAside";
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
import { axiosAuth, http } from "@/src/lib/axios";
import { arNumber } from "@/src/lib/utils";
import { Category } from "@/src/types";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Pencil, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function CategoriesDashboard() {
  const router = useRouter();

  const [categoryId, setCategoryId] = useState("");

  const { data, refetch, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      return await http
        .get("/categories?limit=100")
        .then((res) => res.data.data)
        .catch((err) => console.log(err));
    },
  });

  const { mutate: deleteCategory } = useMutation(async (categoryId: string) => {
    return await axiosAuth
      .delete(`/categories/${categoryId}`)
      .then(() => {
        toast.success("تم حذف القسم بنجاح");
        refetch();
      })
      .catch((err) => toast.error(err.message));
  });

  return (
    <main className="grid w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <DashboardAside active="categories" />
      <AlertDialog>
        {isLoading && (
          <div className="flex items-center justify-center font-bold">
            <p>جاري التحميل ...</p>
          </div>
        )}
        {data && (
          <div className="w-full grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 grid-rows-[repeat(1fr)] content-start place-content-center lg:grid-cols-4 max-w-screen-xl mx-auto px-4 md:px-8">
            {data.map((category: Category) => {
              return (
                <Button
                  variant="outline"
                  className="category-card h-[163px] w-full flex flex-col gap-5 justify-center bg-no-repeat bg-left-top p-5 group relative cursor-default"
                  key={category._id}
                >
                  <div className="flex flex-col">
                    <h3 className="text-lg font-bold capitalize">
                      {category.name}
                    </h3>
                    <p className="text-muted-foreground">
                      {category.productCount > 0
                        ? `عدد المنتجات: ${arNumber(category.productCount)}`
                        : "لا يوجد منتجات"}
                    </p>
                  </div>
                  <div className="absolute items-center justify-center gap-2 w-full h-full bg-background hidden group-hover:flex">
                    <Button
                      size="icon"
                      onClick={() =>
                        router.push(
                          `/dashboard/categories/${category.slug}/edit`,
                        )
                      }
                    >
                      <Pencil size={16} />
                    </Button>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="destructive"
                        size="icon"
                        onMouseEnter={() => setCategoryId(category._id)} // to select the category that should be deleted
                      >
                        <Trash2 size={16} />
                      </Button>
                    </AlertDialogTrigger>
                  </div>
                </Button>
              );
            })}

            <Link
              href={`/dashboard/categories/new`}
              aria-label="new category"
              className="overflow-hidden rounded"
            >
              <Button
                variant="outline"
                className="category-card h-[163px] w-full flex flex-col gap-5 justify-center cursor-pointer bg-no-repeat bg-left-top p-5"
              >
                <Plus />
              </Button>
            </Link>
          </div>
        )}

        {data?.length === 0 && (
          <div className="flex flex-col">
            <main className="flex flex-1 flex-col gap-4 px-4 lg:gap-6 lg:px-6">
              <div
                className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm"
                x-chunk="dashboard-02-chunk-1"
              >
                <div className="flex flex-col items-center gap-1 text-center">
                  <h3 className="text-2xl font-bold tracking-tight">
                    ليس لديك اى أقسام معروضة بعد
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    تستطيع الآن البدء فى إدارة أقسام موقعك بكل سهولة و أمان
                  </p>
                  <Button className="mt-4">
                    <Link href="/dashboard/categories/new">
                      أضف قسماً جديداً
                    </Link>
                  </Button>
                </div>
              </div>
            </main>
          </div>
        )}

        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex justify-start">
              هل أنت متأكد ؟
            </AlertDialogTitle>
            <AlertDialogDescription className="text-right rtl">
              هذا القرار سوف يؤدى الى حذف هذا القسم بالكامل بجميع منتجاته ولا
              يمكن الرجوع فى هذا القرار فيما بعد.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="block gap-2 justify-end">
            <AlertDialogAction
              onClick={() => deleteCategory(categoryId)}
              className="ml-2"
            >
              متابعة
            </AlertDialogAction>
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
