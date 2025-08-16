import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";

export default function Loading({ items }: { items: number }) {
  return (
    <>
      {[...new Array(items)].map((_, index) => (
        <div
          className="w-[288px] animate-pulse border border-[#27272a] bg-card text-card-foreground shadow-sm h-full overflow-hidden rounded-sm"
          key={index}
        >
          <Skeleton className="w-full h-[284px]" />
          <div className="flex flex-col gap-2 px-4 mt-5">
            <Skeleton className="w-full h-7" />
            <Skeleton className="w-24 h-5" />
          </div>
          <div className="flex items-center p-4">
            <div className="flex w-full flex-col items-center gap-2 sm:flex-row sm:justify-between">
              <Skeleton className="w-full h-8" />
              <Skeleton className="w-24 h-8" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
