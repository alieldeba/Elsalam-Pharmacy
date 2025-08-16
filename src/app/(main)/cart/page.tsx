"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";
import { useCart } from "@/src/store/useCart";
import { Product } from "@/src/types";
import CartItem from "@/src/components/CartItem";
import { Button } from "@/src/components/ui/button";
import axios from "axios";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { getCookie } from "cookies-next";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import LoadingButton from "@/src/components/LoadingButton";
import { cartLength, egp } from "@/src/lib/utils";

export default function Cart() {
  const router = useRouter();
  const { cart } = useCart();
  const [isPurchasing, setIsPurchasing] = useState<boolean>(false);

  const { mutate: createCheckoutSession } = useMutation(async () => {
    setIsPurchasing(true);

    await axios
      .post(
        `${process.env.API_URL}/orders/checkout-session/${cart._id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${getCookie("token")}`,
          },
        },
      )
      .then((res) => {
        router.push(res.data.session.url);
      })
      .catch((err) => {
        toast.error("عذرا حدث خطأ اثناء شراء المنتجات");
        setIsPurchasing(false);
        console.log(err);
      });
  });

  return (
    <main className="max-w-screen-xl px-8 m-auto pt-3">
      <Card>
        <CardHeader>
          <CardTitle>سلة التسوق</CardTitle>
          <CardDescription>
            قم بإدارة منتجاتك التى فى سلتك بكل سهولة من مكان واحد فقط
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table className="min-h-[30px]">
            {cart?.cartItems?.length > 0 ? (
              <>
                <TableHeader>
                  <TableRow>
                    <TableHead className="hidden w-[100px] sm:table-cell">
                      <span className="sr-only">الصورة</span>
                    </TableHead>
                    <TableHead className="text-right">إسم المنتج</TableHead>
                    <TableHead className="text-right">الحالة</TableHead>
                    <TableHead className="text-right">
                      الكمية المطلوبة
                    </TableHead>
                    <TableHead className="text-right">السعر</TableHead>
                    <TableHead>
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cart?.cartItems.map((product: Product): any => {
                    return <CartItem key={product._id} productCart={product} />;
                  })}
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <TableCell className="font-bold">الإجمالى</TableCell>
                    <TableCell></TableCell>
                    <TableCell className="hidden sm:block"></TableCell>
                    <TableCell className="text-right ltr font-bold pr-12">
                      {cartLength(cart?.cartItems)}
                    </TableCell>
                    <TableCell className="text-right ltr font-bold">
                      {egp(cart?.totalCartPrice)}
                    </TableCell>
                    <TableCell></TableCell>
                  </TableRow>
                </TableFooter>
              </>
            ) : (
              <div>
                <p className="font-bold text-center">
                  لا يوجد منتجات فى عربة التسوق الخاصة بك
                </p>
              </div>
            )}
          </Table>
        </CardContent>
        <CardFooter>
          <div className="text-xs text-muted-foreground w-[150px]">
            عرض <strong>{cart?.cartItems?.length}</strong> من النتائج
          </div>
          <div className="w-full">
            {isPurchasing ? (
              <LoadingButton />
            ) : (
              <Button
                onClick={() => createCheckoutSession()}
                className="w-full"
              >
                شراء
              </Button>
            )}
          </div>
        </CardFooter>
      </Card>
    </main>
  );
}
