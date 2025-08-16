import { Skeleton } from "@/src/components/ui/skeleton";

export default function CategoriesLoading() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-screen-xl mx-auto px-4 md:px-8">
      {[...new Array(8)].map((_, index) => (
        <Skeleton
          className="category-card h-[163px] w-full flex flex-col gap-5 justify-center bg-no-repeat bg-left-top p-5"
          key={index}
        />
      ))}
    </div>
  );
}
