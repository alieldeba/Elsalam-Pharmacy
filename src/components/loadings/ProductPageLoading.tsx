import dynamic from "next/dynamic";
import { Skeleton } from "../ui/skeleton";

const BreadCrumpsLoading = dynamic(() => import("./BreadCrumpsLoading"));

export default function ProductPageLoading() {
  return (
    <section className="grid items-center gap-8 md:py-8 container sm:cont">
      <BreadCrumpsLoading />
      <div className="flex flex-col gap-8 md:flex-row md:gap-16 mb-5">
        <Skeleton className="w-[380px] h-[380px]" />
        <div className="flex w-full flex-col gap-4 md:w-1/2">
          <Skeleton className="w-96 h-10" />
          <div className="flex my-3 flex-col gap-2">
            <Skeleton className="w-full h-5" />
            <Skeleton className="w-full h-5" />
            <Skeleton className="w-full h-5" />
            <Skeleton className="w-full h-5" />
            <Skeleton className="w-80 h-5" />
          </div>
          <div
            data-orientation="horizontal"
            role="none"
            className="shrink-0 bg-dark h-[1px] w-full my-2"
          >
            <div className="grid gap-4 mt-3">
              <div className="space-y-2">
                <Skeleton className="w-[60px] h-5" />
                <div className="flex gap-3">
                  <div className="relative max-w-xs mx-auto w-24">
                    <Skeleton className="w-full h-8 p-1 border" />
                  </div>
                  <Skeleton className="btn-primary w-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
