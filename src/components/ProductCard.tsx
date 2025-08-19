import Image from "next/image";
import Link from "next/link";
import { Button } from "@/src/components/ui/button";
import { Product } from "../types";
import { getCookie } from "cookies-next";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useCart } from "../store/useCart";
import { toast } from "sonner";
import { StarFilledIcon } from "@radix-ui/react-icons";
import { useState } from "react";
import LoadingButton from "./LoadingButton";
import { Eye, Scan, Star } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "./ui/dialog";
import { egp } from "../lib/utils";

export default function ProductCard({ product }: { product: Product }) {
  const { updateCart } = useCart();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // const { mutate: addItemToCart } = useMutation(async () => {
  //   setIsLoading(true);

  //   try {
  //     const res = await axios.post(
  //       `${process.env.API_URL}/cart`,
  //       {
  //         productId: product._id,
  //       },
  //       {
  //         headers: {
  //           Authorization: `Bearer ${getCookie("token")}`,
  //         },
  //       },
  //     );

  //     toast.success("تم إضافة المنتج الى سلة التسوق");
  //     return updateCart(res.data.data);
  //   } catch (err) {
  //     toast.error("عذرا حدث خطأ أثناء إضافة المنتج الى سلة التسوق");
  //     return console.log(err);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // });

  return (
    <div
      className="border border-muted bg-background text-card-foreground shadow-sm h-full overflow-hidden rounded-sm relative"
      key={product.id}
    >
      {/* <div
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
      </div> */}
      <Link href={`/products/${product.id}`}>
        {product.drug?.image ? (
          <Image
            className="mb-3 object-cover w-full bg-muted text-foreground h-auto"
            src={product.drug?.image}
            alt="صورة المنتج"
            width={300}
            height={250}
          />
        ) : (
          <div className="w-full h-[250px] bg-muted mb-3 relative">
            <Image
              className="mb-3 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none"
              src={product.drug?.image || "/imageIcon.svg"}
              alt="product image"
              width={50}
              height={50}
              draggable="false"
            />
          </div>
        )}
        <div className="px-4 flex flex-col gap-2">
          <h3 className="text-xl font-semibold tracking-tight line-clamp-1">
            {product.drug?.name}
          </h3>
          <p className="text-lg line-clamp-2 text-muted-foreground">
            {egp(product.price)}
          </p>
        </div>
      </Link>
      <div className="flex items-center p-4">
        <div className="flex w-full items-center gap-1.5 sm:flex-row sm:justify-between">
          {/* {isLoading ? (
            <LoadingButton />
          ) : (
            <Button
              className="w-full"
              size="sm"
              onClick={() => addItemToCart()}
              disabled={product.quantity === 0}
            >
              إضافة
            </Button>
          )} */}
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary" size="sm">
                <Eye size={20} strokeWidth={1.25} />
              </Button>
            </DialogTrigger>
            <DialogContent className="p-0 m-0 w-full sm:max-w-[800px] h-[600px] sm:h-[432.7px]">
              <Link
                href={`products/${product.id}`}
                className="absolute left-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
              >
                <Scan size={16} strokeWidth={1.5} />
              </Link>
              <main className="flex flex-col sm:flex-row justify-between rounded-r">
                <div className="w-full sm:w-[45%] h-[300px] sm:h-full bg-muted rounded-sm">
                  <Image
                    src={product.drug?.image}
                    alt={product.drug?.name}
                    width="0"
                    height="0"
                    sizes="100vw"
                    className="w-full h-full object-cover rounded-r"
                  />
                </div>
                <div className="py-10 px-10 w-full sm:w-[55%]">
                  <h1 className="line-clamp-2 text-2xl font-bold">
                    {product.drug?.name}
                  </h1>
                  <p className="text-lg line-clamp-2 text-muted-foreground">
                    {egp(product.price)}
                  </p>
                  {/* <div className="flex gap-1 py-1">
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
                  </div> */}
                  <p className="text-sm line-clamp-2 text-muted-foreground">
                    {product.stock == 0
                      ? "لا يوجد قطع متوفرة."
                      : product.stock == 1
                      ? product.stock + " قطعة متوفرة"
                      : product.stock + " قطع متوفرة"}
                  </p>
                  <p className="line-clamp-4 text-base text-muted-foreground pt-3 sm:pt-12">
                    {product.description}
                  </p>
                </div>
              </main>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}
