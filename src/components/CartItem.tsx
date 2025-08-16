"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../store/useCart";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getCookie } from "cookies-next";
import axios from "axios";
import { getProductBySlug } from "../api/products";
import { TableCell, TableRow } from "./ui/table";
import Image from "next/image";
import { Badge } from "./ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { MoreHorizontal } from "lucide-react";
import { Product } from "../types";
import Link from "next/link";
import { egp } from "../lib/utils";
import { Input } from "./ui/input";
import { axiosAuth } from "../lib/axios";

function CartItem({ productCart }: { productCart: Product }) {
  const { cart, updateCart } = useCart();

  const product = useQuery({
    queryKey: ["product", productCart.slug],
    queryFn: () => getProductBySlug(productCart.slug),
    staleTime: Infinity,
  });

  const [quantity, setQuantity] = useState(productCart.quantity);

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

  const { mutate: updateItemQuantity } = useMutation(
    async (productId: string) => {
      try {
        await axiosAuth
          .put(`/cart/${productId}`, {
            quantity,
          })
          .then((res) => {
            toast.success(".تم تعديل الكمية المطلوبة للمنتج بنجاح");
            console.log(res.data.data);
            updateCart(res.data.data);
          });
      } catch (err) {
        toast.error("عذرا حدث خطأ اثناء تعديل الكمية المطلوبة للمنتج.");
        console.log(err);
      }
    },
  );

  return (
    <TableRow key={productCart._id}>
      <TableCell className="hidden sm:table-cell">
        <Image
          alt="productCart image"
          className="aspect-square rounded-md object-cover"
          height="64"
          src={productCart.imageCover}
          width="64"
        />
      </TableCell>
      <TableCell className="font-medium truncate max-w-[300px]">
        <Link
          href={`/products/${productCart.slug}`}
          className="hover:text-indigo-600 transition-all"
        >
          {productCart.title}
        </Link>
      </TableCell>
      <TableCell>
        {productCart?.quantity > (product.data?.quantity || -1) ? (
          <Badge variant="destructive">مُباع</Badge>
        ) : (
          <Badge variant="default">متوفر</Badge>
        )}
      </TableCell>
      {product.data && (
        <TableCell>
          <div className="flex">
            <Button
              size="sm"
              variant="outline"
              className="rounded-l-none"
              onClick={() => {
                if (quantity === 0) return;
                setQuantity(quantity - 1);
                updateItemQuantity(productCart._id);
              }}
              disabled={quantity <= 0}
            >
              -
            </Button>
            <Input
              type="number"
              min={0}
              value={quantity}
              onChange={(e: any) => setQuantity(e.target.value)}
              max={product.data.quantity}
              className="flex border opacity-[100%_!important] border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 h-8 w-16 rounded-none border-x-0"
              disabled
            />
            <Button
              size="sm"
              variant="outline"
              className="rounded-r-none"
              onClick={() => {
                setQuantity(quantity + 1);
                updateItemQuantity(productCart._id);
              }}
              disabled={product.data.quantity <= quantity}
            >
              +
            </Button>
          </div>
        </TableCell>
      )}
      <TableCell className="ltr text-right font-sans">
        {egp(productCart.price * productCart.quantity)}
      </TableCell>
      <TableCell>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button aria-haspopup="true" size="icon" variant="ghost">
              <MoreHorizontal className="h-4 w-4" />
              <span className="sr-only">إظهار القائمة</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() => removeItemFromCart(productCart._id)}
            >
              حذف
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}

export default CartItem;
