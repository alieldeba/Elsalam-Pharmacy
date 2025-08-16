"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { MagnifyingGlassIcon } from "@radix-ui/react-icons";

import { isMacOs, minifyText } from "@/src/lib/utils";
import { Button } from "@/src/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/src/components/ui/command";
import { Skeleton } from "@/src/components/ui/skeleton";
import { Icons } from "@/src/components/icons";
import { Kbd } from "@/src/components/kbd";
import { useQuery } from "@tanstack/react-query";
import { http } from "../lib/axios";
import { toast } from "sonner";
import { Product } from "../types";
import { ArrowUpLeft } from "lucide-react";
import Link from "next/link";

export function Search() {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState<string>("");

  const { data, isFetching, isLoading } = useQuery({
    queryKey: ["products", "search", query],
    queryFn: async () => {
      if (!query) return;

      return await http
        .get(`/products?keyword=${query}&limit=8`)
        .then((res) => {
          return res.data.data;
        })
        .catch((err) => {
          toast(err);
          return;
        });
    },
  });

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const onSelect = React.useCallback((callback: () => unknown) => {
    setOpen(false);
    callback();
  }, []);

  return (
    <>
      <Button
        variant="outline"
        className="relative size-9 p-0 xl:h-10 xl:w-60 xl:justify-start xl:px-3 xl:py-2"
        onClick={() => setOpen(true)}
      >
        <MagnifyingGlassIcon className="size-4 xl:mr-2" aria-hidden="true" />
        <span className="hidden xl:inline-flex mr-2">جرب إبحث...</span>
        <span className="sr-only">جرب إبحث...</span>
        <Kbd
          title={isMacOs() ? "Command" : "Control"}
          className="pointer-events-none absolute left-1.5 top-1.5 hidden xl:block"
        >
          {isMacOs() ? "⌘" : "Ctrl"} K
        </Kbd>
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={(open) => {
          setOpen(open);
          if (!open) {
            setQuery("");
          }
        }}
      >
        <CommandInput
          placeholder="إبدأ البحث عن منتجاتك"
          value={query}
          onValueChange={setQuery}
        />
        <CommandList>
          <div
            className={`${
              isLoading || isFetching || (query && data?.length > 0)
                ? "hidden"
                : "block"
            } py-6 text-center text-sm`}
          >
            لا يوجد منتجات
          </div>
          {isFetching || isLoading ? (
            <div className="space-y-1 overflow-hidden px-1 py-2">
              <Skeleton className="h-4 w-10 rounded" />
              <Skeleton className="h-8 rounded-sm" />
              <Skeleton className="h-8 rounded-sm" />
            </div>
          ) : (
            <>
              {data &&
                data.map((product: Product) => {
                  return (
                    <CommandItem
                      key={product._id}
                      className="h-9 flex justify-between"
                      value={minifyText(
                        product.title + " " + product.description,
                      )}
                      onSelect={() =>
                        onSelect(() => router.push(`/products/${product.slug}`))
                      }
                    >
                      <div className="flex">
                        <Icons.product
                          className="mr-2.5 size-3 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <span className="truncate mr-2 w-[400px]">
                          {product.title}
                        </span>
                      </div>

                      <ArrowUpLeft className="cursor-pointer" />
                    </CommandItem>
                  );
                })}
            </>
          )}
        </CommandList>
      </CommandDialog>
    </>
  );
}
