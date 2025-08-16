import React, { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { useCart } from "../store/useCart";
import { Button } from "./ui/button";
import { getCookie } from "cookies-next";
import { Separator } from "./ui/separator";
import LoadingButton from "./LoadingButton";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "sonner";
import CartItemSheet from "./CartItemSheet";
import { Product } from "../types";
import { egp } from "../lib/utils";

function CartSheet() {
  const router = useRouter();
  const { cart, updateCart } = useCart();
  const [isPurchasing, setIsPurchasing] = useState<boolean>(false);

  const token = getCookie("token");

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
        toast.success("تم قبول طلب الشراء بنجاح");
        router.push(res.data.session.url);
      })
      .catch((err) => {
        toast.error("عذرا حدث خطأ اثناء شراء المنتجات");
        setIsPurchasing(false);
        console.log(err);
      });
  });

  useQuery({
    queryKey: ["cart"],
    queryFn: () => {
      if (token) {
        return axios
          .get(`${process.env.API_URL}/cart`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })
          .then((res) => updateCart(res.data.data))
          .catch((err) => console.log(err));
      }
    },
    // staleTime: 1200,
  });

  function cartLength(cartItems: any) {
    let length = 0;

    cartItems.forEach((product: any) => {
      length += product.quantity;
    });

    return length;
  }

  return (
    <>
      {" "}
      {cart?.cartItems?.length > 0 && token ? (
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="gap-3 relative">
              <span className="absolute flex items-center justify-center rounded-full bg-background w-6 h-6 -top-2 -right-2">
                {cartLength(cart.cartItems)}
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <circle cx="8" cy="21" r="1"></circle>
                <circle cx="19" cy="21" r="1"></circle>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
              </svg>
            </Button>
          </SheetTrigger>
          <SheetContent className="cart">
            <SheetHeader>
              <SheetTitle>سلة التسوق ({cartLength(cart.cartItems)})</SheetTitle>
            </SheetHeader>
            <Separator className="mt-3 border-b border-accent" />
            <div className="mt-5 flex flex-col gap-3 h-[calc(100vh-250px)] overflow-y-scroll">
              {cart.cartItems?.map((product: Product, idx: number) => {
                return <CartItemSheet productCart={product} key={idx} />;
              })}
            </div>
            <Separator className="border my-3" />
            <SheetFooter className="flex sm:flex-col w-full relative bottom-0">
              <div className="flex w-full justify-between">
                <h4>التخفيض</h4>
                <p>
                  <span className="text-xs">EGP</span> 0
                </p>
              </div>
              <div className="flex w-full justify-between">
                <h4>الضريبة</h4>
                <p>
                  <span className="text-xs">EGP</span> 0
                </p>
              </div>
              <div className="flex w-full justify-between">
                <h4>الإجمالى</h4>
                <p>{egp(cart.totalCartPrice ? cart.totalCartPrice : 0)}</p>
              </div>
              <div className="w-full mt-3">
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
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ) : (
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="gap-3" aria-label="cart">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <circle cx="8" cy="21" r="1"></circle>
                <circle cx="19" cy="21" r="1"></circle>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
              </svg>
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>سلة التسوق</SheetTitle>
            </SheetHeader>
            <Separator className="mt-3 border-b border-accent" />
            <div className="flex flex-col gap-2 w-full h-[calc(100vh-65px)] justify-center items-center text-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mb-4 h-16 w-16 text-muted-foreground"
                aria-hidden="true"
              >
                <circle cx="8" cy="21" r="1"></circle>
                <circle cx="19" cy="21" r="1"></circle>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
              </svg>
              <h3 className="text-xl text-bold text-muted-foreground">
                ليس لديك اى منتجات فى سلة التسوق
              </h3>
            </div>
          </SheetContent>
        </Sheet>
      )}
    </>
  );
}

export default React.memo(CartSheet);
