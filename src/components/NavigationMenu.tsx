"use client";

import * as React from "react";
import Link from "next/link";

import { arNumber, cn } from "@/src/lib/utils";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/src/components/ui/navigation-menu";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../api/categories";
import { Category } from "../types";
import { Button } from "./ui/button";

export function NavigationMenuDemo() {
  const categories = useQuery({
    queryKey: ["categories", "navigation"],
    queryFn: () => getCategories("limit=6&sort=createdAt"),
  });

  return (
    <NavigationMenu className="z-[999] hidden md:block pr-24 lg:pr-60 xl:pr-24">
      <NavigationMenuList>
        <NavigationMenuItem>
          <Button variant="ghost" className="font-semibold">
            <Link href="/products">المنتجات</Link>
          </Button>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>الاصناف</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] rtl">
              {categories.data &&
                categories.data.map((category: Category) => (
                  <ListItem
                    key={category.name}
                    title={category.name}
                    href={`/categories/${category.slug}`}
                  >
                    {category.productCount > 0
                      ? `يوجد ${arNumber(
                          category.productCount,
                        )} منتجاَ فى هذا القسم.`
                      : "لا يوجد منتجات فى هذا القسم بعد."}
                  </ListItem>
                ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>الرئيسية</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
              <li className="row-span-3">
                <NavigationMenuLink asChild>
                  <Link
                    href="/"
                    className="flex h-full w-full select-none flex-col justify-end items-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                  >
                    <Image
                      src="/logo.png"
                      alt="tasawaq logo"
                      width={40}
                      height={40}
                    />
                    <div className="mb-2 mt-4 text-lg font-medium">تسوق</div>
                    <p className="text-sm leading-tight text-muted-foreground">
                      موقع بيع و شراء إلكترونى لبيع و شراء المنتجات بسهولة
                    </p>
                  </Link>
                </NavigationMenuLink>
              </li>
              <ListItem href="/" title="كيفية الإستخدام">
                كل ما تريد معرفته عن كيفية استخدام الموقع
              </ListItem>
              <ListItem href="/" title="سياسة الخصوصية">
                كل ما تريد معرفته عن كيفية استخدام الموقع
              </ListItem>
              <ListItem href="/" title="الامان">
                كل ما تريد معرفته عن كيفية استخدام الموقع
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className,
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
