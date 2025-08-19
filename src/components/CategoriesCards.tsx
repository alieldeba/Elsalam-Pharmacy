"use client";

// import "../styles/categoryCards.css";
import Link from "next/link";
import { Button } from "./ui/button";
import {
  Footprints,
  Gamepad2,
  MonitorSmartphone,
  Shapes,
  Shirt,
  ShoppingBag,
  Tablets,
} from "lucide-react";
import CategoriesLoading from "./loadings/CategoriesLoading";

export default function CategoriesCards() {
  // const { isLoading, data } = useQuery({
  //   queryKey: ["categories"],
  //   queryFn: () => getCategories("limit=8"),
  // });

  const categories = [
    // {
    //   name: "الالعاب",
    //   slug: "الالعاب",
    //   icon: <Gamepad2 size={20} strokeWidth={2} />,
    // },
    // {
    //   name: "الملابس",
    //   slug: "الملابس",
    //   icon: <Shirt size={20} strokeWidth={2} />,
    // },
    // {
    //   name: "الإلكترونيات",
    //   slug: "الإلكترونيات",
    //   icon: <MonitorSmartphone size={20} strokeWidth={2} />,
    // },
    // {
    //   name: "الأحذية",
    //   slug: "الأحذية",
    //   icon: <Footprints size={20} strokeWidth={2} />,
    // },
    {
      name: "Capsules",
      slug: "capsules",
      icon: <Tablets size={20} strokeWidth={2} />,
    },
    {
      name: "Tablets",
      slug: "tablets",
      icon: <Tablets size={20} strokeWidth={2} />,
    },
  ];

  return (
    <section className="mb-12">
      <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center mb-8">
        <h2 className="text-3xl font-bold leading-[1.1] sm:text-3xl md:text-5xl text-foreground">
          الأصناف
        </h2>
        <p className="max-w-[46rem] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
          تصفح أصنافنا وابحث عن أفضل المنتجات لك.
        </p>
      </div>
      {/* {isLoading && <CategoriesLoading />} */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-screen-xl mx-auto px-4 md:px-8">
        {categories &&
          categories.map((category, idx) => {
            return (
              <Link
                href={`/categories/${category.slug}`}
                aria-label={category.name}
                className="overflow-hidden rounded"
                key={idx}
              >
                <Button
                  variant="outline"
                  className="category-card h-[163px] w-full flex flex-col gap-5 justify-center cursor-pointer bg-no-repeat bg-left-top p-5"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-full border-2 border-muted-foreground">
                    {category.icon}
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-lg font-bold capitalize">
                      {category.name}
                    </h3>
                  </div>
                </Button>
              </Link>
            );
          })}
      </div>
    </section>
  );
}
