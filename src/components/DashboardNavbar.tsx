"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { deleteCookie, getCookie } from "cookies-next";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "../store/useCart";
import { useUser } from "../store/useUser";
const SearchOverlay = dynamic(() => import("./SearchOverlay"));
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { NavigationMenuDemo } from "./NavigationMenu";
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
} from "./ui/alert-dialog";
import dynamic from "next/dynamic";
import { useHotkeys } from "react-hotkeys-hook";
import { LayoutDashboard, LogOut, User } from "lucide-react";

export default function Header() {
  const [showSearch, setShowSearch] = useState<boolean>(false);
  const { cart, updateCart } = useCart();
  const { updateUser, user } = useUser();

  const token = getCookie("token");

  useQuery({
    queryKey: ["auth", "users"],
    queryFn: async () => {
      if (token) {
        return axios
          .get(`${process.env.API_URL}/users/me`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })
          .then((res) => updateUser(res.data))
          .catch((err) => console.log(err));
      }
    },
    // staleTime: Infinity,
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

  useHotkeys("ctrl+k", (event) => {
    event.preventDefault();

    setShowSearch(!showSearch);
    return true;
  });

  function cartLength(cartItems: any) {
    let length = 0;

    cartItems.forEach((product: any) => {
      length += product.quantity;
    });

    return length;
  }

  function logout() {
    updateUser(null);
    updateCart(null);
    deleteCookie("token");
    toast.success("تم تسجيل الخروج بنجاح");
  }

  return (
    <>
      {showSearch && (
        <SearchOverlay showSearch={showSearch} setShowSearch={setShowSearch} />
      )}
      <header className="fixed w-full top-0 bg-background z-40 h-[90px] border-b">
        <nav className="pb-5 md:text-sm">
          <div className="flex gap-3 items-center justify-between max-w-screen-xl mx-auto px-4 md:px-8">
            <div className="flex items-center justify-between py-5 md:block">
              <div className="flex items-center gap-12">
                <Link href="/">
                  <Image
                    src="/logo.png"
                    width={50}
                    height={50}
                    className="min-w-[50px] min-h-[50px]"
                    alt="شعار تسوق"
                  />
                </Link>
                <NavigationMenuDemo />
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                aria-label="search bar"
                className="inline-flex flex-row-reverse items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-dark bg-default shadow-sm relative xl:w-60 xl:justify-start xl:px-3"
                onClick={() => setShowSearch(true)}
              >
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
                  className="h-4 w-4 xl:mr-2"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </svg>
                <span className="hidden xl:inline-flex ml-5 font-semibold">
                  أبحث عن منتجات
                </span>
                <kbd className="ltr pointer-events-none absolute right-1.5 top-1.5 hidden h-6 select-none items-center gap-1 rounded border border-dark px-1.5 font-mono text-[10px] font-medium opacity-100 xl:flex">
                  Ctrl + K
                </kbd>
              </Button>

              <Button variant="outline" className="gap-3 relative">
                <Link href="/cart">
                  {cart?.cartItems?.length > 0 && user && token && (
                    <span className="absolute flex items-center justify-center rounded-full bg-background w-6 h-6 -top-2 -right-2">
                      {cartLength(cart?.cartItems)}
                    </span>
                  )}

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
                </Link>
              </Button>
              <AlertDialog>
                {user && token ? (
                  <DropdownMenu dir="rtl">
                    <DropdownMenuTrigger asChild>
                      <Avatar className="cursor-pointer border">
                        <AvatarImage src={user.image} alt={user.name} />
                        <AvatarFallback>
                          {user.name[0].toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="end">
                      <DropdownMenuLabel className="pb-0">
                        {user.name}
                      </DropdownMenuLabel>
                      <DropdownMenuLabel className="text-muted-foreground pt-0">
                        {user.email}
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {user.role === "admin" && (
                        <DropdownMenuItem className="cursor-pointer w-full">
                          <LayoutDashboard className="h-4 w-4 ml-2" />
                          <Link href="/dashboard" className="w-full">
                            لوحة التحكم
                          </Link>
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuGroup>
                        <DropdownMenuItem className="cursor-pointer">
                          <User className="h-4 w-4 ml-2" />
                          <Link href="/account">حسابى</Link>
                        </DropdownMenuItem>
                      </DropdownMenuGroup>

                      <DropdownMenuSeparator />
                      <AlertDialogTrigger asChild>
                        <DropdownMenuItem className="cursor-pointer w-full">
                          <LogOut className="h-4 w-4 ml-2" />
                          تسجيل الخروج
                        </DropdownMenuItem>
                      </AlertDialogTrigger>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link href="/login">
                    <Button variant="outline">تسجيل</Button>
                  </Link>
                )}
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle className="flex justify-start">
                      هل انت متأكد؟
                    </AlertDialogTitle>
                    <AlertDialogDescription className="text-right rtl">
                      سيؤدى هذا القرار الى تسجيل خروجك من حسابك فى موقعنا و لن
                      تستطيع الدخول الى حسابك مجددا اللا عندما تسجل الدخول
                      منصفحة تسجيل الدخول بالأعلى.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter className="block gap-2 justify-end">
                    <AlertDialogAction
                      onClick={() => logout()}
                      className="ml-2"
                    >
                      متابعة
                    </AlertDialogAction>
                    <AlertDialogCancel>إلغاء</AlertDialogCancel>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
