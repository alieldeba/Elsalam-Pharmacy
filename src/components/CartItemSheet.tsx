import React from "react";
import { Button } from "./ui/button";
import { TrashIcon } from "lucide-react";
import { Separator } from "./ui/separator";
import Link from "next/link";
import Image from "next/image";
import { Product } from "../types";
import { toast } from "sonner";
import axios from "axios";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getCookie } from "cookies-next";
import { useCart } from "../store/useCart";
import { getProductBySlug } from "../api/products";

function CartItemSheet({
  productCart,
}: {
  productCart: Product;
}) {
  const { cart, updateCart } = useCart();

  const { mutate: removeItemFromCart } = useMutation(
    async (productId: string) => {
      try {
        const res = await axios.delete(
          `${process.env.API_URL}/cart/${productId}`,
          {
            headers: {
              Authorization: `Bearer ${getCookie("token")}`,
            },
          },
        );
        toast.success("تم حذف المنتج من سلة التسوق");
        updateCart(res.data.data);
      } catch (err) {
        toast.error("عذرا حدث خطأ اثناء حذف المنتج من سلة التسوق");
        console.log(err);
      }
    },
  );

  const product = useQuery({
    queryKey: ["product", productCart.slug],
    queryFn: () => getProductBySlug(productCart.slug),
    staleTime: Infinity,
  });

  return (
    <div>
      <div
        className={`p-2 ${
          productCart?.quantity > (product.data?.quantity || -1)
            ? " border-2 rounded border-destructive animate-pulse"
            : ""
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex gap-3 items-start">
            <Link href={`/products/${productCart.slug}`}>
              <Image
                src={productCart.imageCover}
                width={100}
                height={100}
                alt={productCart.title}
                className="rounded min-w-[100px] min-h-[100px]"
              />
            </Link>
            <div className="flex flex-col gap-1">
              <h4 className="text-md break-words">{productCart.title}</h4>
              <span className="text-sm text-muted-foreground">
                {new Intl.NumberFormat().format(
                  productCart.price * productCart.quantity,
                )}{" "}
                = {new Intl.NumberFormat().format(productCart.quantity)} ×{" "}
                {new Intl.NumberFormat().format(productCart.price)}{" "}
              </span>
              <span className="text-sm text-muted-foreground">
                {productCart.category.name}
              </span>
            </div>
          </div>
          <Button
            variant="outline"
            className="p-3"
            onClick={() => removeItemFromCart(productCart._id)}
          >
            <TrashIcon size={14} />
          </Button>
        </div>
      </div>
      {/* <Separator
        className={`border my-3 ${
          idx === cart.cartItems.length - 1
            ? "hidden"
            : "" || productCart?.quantity > (product.data?.quantity || -1)
            ? "hidden"
            : ""
        }`}
      /> */}
    </div>
  );
}

export default React.memo(CartItemSheet);
