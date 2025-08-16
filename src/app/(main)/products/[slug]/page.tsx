"use client";

import { useEffect, useState } from "react";
import { getProductBySlug, getReviewsOfProduct } from "@/src/api/products";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { getCookie } from "cookies-next";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
const BreadCrumps = dynamic(() => import("@/src/components/BreadCrumps"));
const ProductPageLoading = dynamic(
  () => import("@/src/components/loadings/ProductPageLoading"),
);
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/src/components/ui/avatar";
import { Separator } from "@/src/components/ui/separator";
import { Product, Review } from "@/src/types";
import { toast } from "sonner";
import { useCart } from "@/src/store/useCart";
import { DotsVerticalIcon, StarFilledIcon } from "@radix-ui/react-icons";
import { CornerDownLeft, Mic, Paperclip, StarIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";
import LoadingButton from "@/src/components/LoadingButton";
import { useUser } from "@/src/store/useUser";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion";
import {
  differenceInDays,
  differenceInWeeks,
  differenceInYears,
  formatDistanceToNow,
} from "date-fns";
import arLocale from "date-fns/locale/ar";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import ImageZoom from "@/src/components/ImageZoom";
import { arNumber, egp } from "@/src/lib/utils";

export default function ProductPage({ params }: { params: { slug: string } }) {
  const token = getCookie("token");

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [review, setReview] = useState("");
  const [rating, setRating] = useState(1);

  const [quantity, setQuantity] = useState(0);

  const { cart, updateCart } = useCart();
  const { user } = useUser();

  const product = useQuery({
    queryKey: ["product", params.slug],
    queryFn: () => getProductBySlug(params.slug),
    staleTime: Infinity,
  });

  const reviews = useQuery({
    queryKey: ["reviews", product?.data?._id],
    queryFn: () => {
      if (product?.data?._id) {
        return getReviewsOfProduct(product.data._id);
      }
    },
    staleTime: Infinity,
  });

  const { mutate: addItemToCart } = useMutation(async () => {
    setIsLoading(true);
    try {
      const res = await axios.post(
        `${process.env.API_URL}/cart`,
        {
          productId: product.data._id,
          quantity,
        },
        {
          headers: {
            Authorization: `Bearer ${getCookie("token")}`,
          },
        },
      );
      if (quantity > 1) {
        toast.success("تم إضافة المنتجات الى سلة التسوق");
      } else {
        toast.success("تم إضافة المنتج الى سلة التسوق");
      }
      return updateCart(res.data.data);
    } catch (err) {
      if (quantity > 1) {
        toast.error("عذرا حدث خطأ أثناء إضافة المنتجات الى سلة التسوق");
      } else {
        toast.error("عذرا حدث خطأ أثناء إضافة المنتج الى سلة التسوق");
      }
      return console.log(err);
    } finally {
      setIsLoading(false);
    }
  });

  function addReview() {
    axios
      .post(
        `${process.env.API_URL}/products/${product.data._id}/reviews`,
        {
          title: review,
          rating: rating,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then(() => {
        toast.success("تم إضافة تعليقك بنجاح");
        setReview("");
        setRating(1);
        reviews.refetch();
      })
      .catch((err) => {
        console.log(err);
        toast.error("عذرا لم يتم إضافة تعليقك");
      });
  }

  function deleteReview(reviewId: string) {
    axios
      .delete(`${process.env.API_URL}/reviews/${reviewId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(() => {
        toast.success("تم حذف التعليق بنجاح");
        reviews.refetch();
      })
      .catch((err) => {
        console.log(err);
        toast.error("عذرا لم يتم حذف التعليق");
      });
  }

  useEffect(() => {
    cart?.cartItems?.map((item: Product) => {
      item?.slug === product?.data?.slug ? setQuantity(item.quantity) : "";
    });
  }, [cart, product.data]);

  const formatTimeDifference = (date: Date) => {
    const daysAgo = differenceInDays(new Date(), new Date(date));
    const weeksAgo = differenceInWeeks(new Date(), new Date(date));
    const yearsAgo = differenceInYears(new Date(), new Date(date));

    if (yearsAgo >= 1) {
      return `منذ ${yearsAgo} عام`;
    } else if (weeksAgo >= 1) {
      return `منذ ${weeksAgo} اسبوع`;
    } else if (daysAgo >= 1) {
      return `منذ ${daysAgo} يوم`;
    } else {
      // If less than a day, use formatDistanceToNow for more detailed time format
      return formatDistanceToNow(new Date(date), {
        addSuffix: true,
        locale: arLocale,
      });
    }
  };

  return (
    <div>
      {product.isLoading || product.isFetching ? (
        <ProductPageLoading />
      ) : (
        <section className="grid items-center gap-8 max-w-screen-xl mx-auto px-4 md:px-8">
          <BreadCrumps
            links={[
              {
                name: "المنتجات",
                href: "/products",
              },
              {
                name: product.data.category.name,
                href: `/categories/${product.data.category.slug}`,
              },
              {
                name: product.data.title,
                href: `/products/${product.data.slug}`,
              },
            ]}
          />
          <div className="flex flex-col gap-8 lg:flex-row md:gap-16 mb-12">
            <div className="flex flex-col">
              <ImageZoom
                src={product.data.imageCover || "/product-placeholder.webp"}
                alt={product.data.title}
                width={500}
                height={500}
                className="object-cover rounded-lg w-[600px] h-[380px]"
              />
              <div className="flex gap-5 mt-5">
                {[...new Array(4)].map((_, idx) => (
                  <>
                    {product.data.images[idx] && (
                      <ImageZoom
                        key={idx}
                        src={product.data.images[idx]}
                        alt={product.data.title}
                        width={80}
                        height={80}
                        className="object-cover rounded-lg"
                      />
                    )}
                  </>
                ))}
              </div>
            </div>
            <div className="flex w-full flex-col gap-4">
              <div className="flex gap-3">
                <div
                  className={`flex items-center gap-1 w-fit text-white rounded-full ${
                    +product.data.averageRating.toFixed(1) >= 4
                      ? "bg-green-600"
                      : +product.data.averageRating.toFixed(1) >= 3
                      ? "bg-orange-600"
                      : "bg-red-600"
                  } py-1 px-2`}
                >
                  <span className="text-sm font-bold">
                    {product.data.averageRating.toFixed(1)}
                  </span>
                  <StarFilledIcon width={13} height={13} />
                </div>
                <span className="text-muted-foreground">
                  {reviews?.data?.data.length}{" "}
                  {reviews?.data?.data.length == 1 ||
                  reviews?.data?.data.length == 0
                    ? "تقييم"
                    : "تقييمات"}
                </span>
              </div>
              <h1 className="line-clamp-1 text-xl md:text-4xl font-bold w-[380px] md:w-full">
                {product.data.title}
              </h1>
              <Accordion
                type="single"
                collapsible
                className="w-full"
                defaultValue="description"
              >
                <AccordionItem value="description">
                  <AccordionTrigger className="hover:no-underline">
                    <button className="font-bold">المواصفات</button>
                  </AccordionTrigger>
                  <AccordionContent>
                    {product.data.description}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <p className="text-xl">{egp(product.data.price)}</p>
              <p className="text-base text-muted-foreground">
                {product.data.quantity == 0
                  ? "لا يوجد قطع متوفرة."
                  : arNumber(product.data.quantity) + " قطعة متوفرة"}
              </p>
              <div>
                <div className="flex w-[380px] md:w-full">
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-l-none"
                    onClick={() => {
                      if (quantity === 0) return;
                      setQuantity(quantity - 1);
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
                    onClick={() => setQuantity(quantity + 1)}
                    disabled={product.data.quantity <= quantity}
                  >
                    +
                  </Button>
                  {isLoading ? (
                    <LoadingButton className="mr-2 w-[200px]" />
                  ) : (
                    <Button
                      className="mr-2 w-[200px]"
                      size="sm"
                      onClick={() => addItemToCart()}
                      disabled={quantity === 0}
                    >
                      الإضافة الى العربة
                    </Button>
                  )}
                </div>
              </div>
              <Separator className="border my-5" />
              <div className="mt-6 flex flex-col gap-3">
                {(reviews?.data?.data.length > 0 || user) && (
                  <h3 className="text-3xl font-bold pb-5">التعليقات</h3>
                )}
                {user && (
                  <div>
                    <section className="mb-5 flex flex-col gap-3 items-start">
                      <div className="flex justify-between items-center w-full">
                        <div className="flex gap-3 items-center">
                          <Link href="/account">
                            <Avatar>
                              <AvatarImage src={user?.image} alt={user?.name} />
                              <AvatarFallback>{user?.name[0]}</AvatarFallback>
                            </Avatar>
                          </Link>
                          <h5 className="text-md">{user.name}</h5>
                        </div>
                        <div className="flex gap-1">
                          {[...new Array(5)].map((_, idx) => (
                            <>
                              {rating >= idx + 1 ? (
                                <StarFilledIcon
                                  key={idx}
                                  className="text-yellow cursor-pointer"
                                  width={15}
                                  height={15}
                                  onClick={() => setRating(idx + 1)}
                                />
                              ) : (
                                <StarIcon
                                  className="text-yellow cursor-pointer"
                                  width={15}
                                  height={15}
                                  onClick={() => setRating(idx + 1)}
                                />
                              )}
                            </>
                          ))}
                        </div>
                      </div>
                      <form
                        className="relative w-full overflow-hidden rounded-lg border bg-background focus-within:ring-1 focus-within:ring-ring"
                        onSubmit={(e) => {
                          e.preventDefault();
                          addReview();
                        }}
                      >
                        <Label htmlFor="message" className="sr-only">
                          تعليق
                        </Label>
                        <Textarea
                          id="message"
                          placeholder="اكتب تعليقك و ملاحظاتك عن هذا المنتج هنا..."
                          className="min-h-[8rem] resize-none border-0 p-3 mb-12 shadow-none focus-visible:ring-0 relative"
                          onChange={(e) => setReview(e.target.value)}
                          value={review}
                        />
                        <div className="flex items-center p-3 pt-0 absolute bottom-0 left-0">
                          <Button
                            type="submit"
                            size="sm"
                            className="ml-auto gap-1.5"
                          >
                            إرسال التعليق
                            <CornerDownLeft className="size-3.5" />
                          </Button>
                        </div>
                      </form>
                    </section>
                  </div>
                )}
                <div className="w-full">
                  {reviews?.data?.data &&
                    reviews.data.data.map((review: Review, idx: number) => {
                      const date = new Date(review.createdAt); // create a Date object from the string
                      return (
                        <section className="relative" key={review._id}>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <DotsVerticalIcon className="absolute left-0 cursor-pointer" />
                            </DropdownMenuTrigger>
                            {user && (
                              <DropdownMenuContent className="rtl">
                                <DropdownMenuItem
                                  className={`cursor-pointer ${
                                    review.user?._id === user?._id
                                      ? "block"
                                      : "hidden"
                                  }`}
                                >
                                  تعديل التعليق
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  className={`cursor-pointer ${
                                    review.user?._id === user?._id ||
                                    user?.role === "admin"
                                      ? "block"
                                      : "hidden"
                                  }`}
                                  onClick={() => deleteReview(review._id)}
                                >
                                  حذف التعليق
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  className={`cursor-pointer ${
                                    review.user?._id !== user?._id &&
                                    user?.role !== "admin"
                                      ? "block"
                                      : "hidden"
                                  }`}
                                >
                                  إبلاغ عن هذا التعليق
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            )}
                          </DropdownMenu>
                          <div
                            className="flex gap-2 flex-col w-full mb-12"
                            key={review._id}
                          >
                            <div className="flex gap-2">
                              <Avatar className="w-[40px] h-[40px] ml-2">
                                <AvatarImage
                                  src={review.user?.image}
                                  alt={review.user?.name}
                                />
                                <AvatarFallback>
                                  {review.user?.name[0]}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex flex-col w-[calc(100%-100px)]">
                                {review.user?.name ? (
                                  <div className="flex justify-between">
                                    <div className="flex gap-2">
                                      <p className="text-base">
                                        {review.user.name}
                                      </p>
                                      <div className="flex gap-[2px] items-center">
                                        {[...new Array(5)].map((_, idx) => (
                                          <>
                                            {review.rating >= idx + 1 ? (
                                              <StarFilledIcon
                                                key={idx}
                                                className="text-yellow"
                                                width={13}
                                                height={13}
                                              />
                                            ) : (
                                              <StarIcon
                                                className="text-yellow"
                                                width={13}
                                                height={13}
                                              />
                                            )}
                                          </>
                                        ))}
                                      </div>
                                    </div>
                                    <p className="text-muted-foreground mr-1 text-sm">
                                      {formatTimeDifference(date)}
                                    </p>
                                  </div>
                                ) : (
                                  <div className="flex justify-between">
                                    <p className="text-sm text-amber-700 dark:text-yellow">
                                      حساب محذوف
                                    </p>
                                    <p className="text-muted-foreground mr-1 text-sm">
                                      {formatTimeDifference(date)}
                                    </p>
                                  </div>
                                )}
                                <p className="text-base">{review.title}</p>
                              </div>
                            </div>
                          </div>
                          <Separator
                            className={`border my-5 ${
                              idx + 1 === reviews.data.data.length
                                ? "hidden"
                                : "block"
                            }`}
                          />
                        </section>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
