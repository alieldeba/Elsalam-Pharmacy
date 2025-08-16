import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import React from "react";
import { Button } from "./ui/button";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

export default function Pagination({ data, url }: any) {
  const router = useRouter();
  let urlParams: any = useSearchParams();

  function addPaginationQueries(page: number) {
    router.push(
      `${url}?${
        urlParams.get("keyword")
          ? "keyword=" + urlParams.get("keyword") + "&"
          : ""
      }page=${page}&limit=${urlParams.get("limit") || 8}`,
    );
  }

  return (
    <>
      {(data.paginationResults.next || data.paginationResults.prev) && (
        <section className="flex w-full justify-center mt-5">
          <div className="flex flex-row-reverse flex-wrap items-center justify-center gap-2">
            <Button
              variant="outline"
              className="w-8"
              onClick={() =>
                addPaginationQueries(data.paginationResults.numberOfPages)
              }
              disabled={
                (+urlParams.get("page") || 1) ==
                data.paginationResults.numberOfPages
              }
            >
              <div>
                <ChevronsLeft size={20} strokeWidth={1.5} />
              </div>
            </Button>

            <Button
              variant="outline"
              className="w-8"
              onClick={() => addPaginationQueries(data.paginationResults.next)}
              disabled={
                (+urlParams.get("page") || 1) ==
                data.paginationResults.numberOfPages
              }
            >
              <div>
                <ChevronLeft size={20} strokeWidth={1.5} />
              </div>
            </Button>

            <div className="flex gap-2">
              {[...new Array(data.paginationResults.numberOfPages)].map(
                (_, index) => {
                  return (
                    <div key={index}>
                      {index + 1 === 1 ||
                      index + 1 === data.paginationResults.numberOfPages ||
                      index + 1 === data.paginationResults.currentPage ||
                      data.paginationResults.currentPage - 2 === index + 1 ||
                      data.paginationResults.currentPage - 1 === index + 1 ||
                      data.paginationResults.currentPage + 2 === index + 1 ||
                      data.paginationResults.currentPage + 1 === index + 1 ? (
                        <Button
                          variant={
                            data.paginationResults.currentPage === index + 1
                              ? "default"
                              : "outline"
                          }
                          className="w-8 font-bold"
                          onClick={() => addPaginationQueries(index + 1)}
                          key={index}
                        >
                          {index + 1}
                        </Button>
                      ) : (
                        <>
                          {(index + 1 ==
                            +data.paginationResults.currentPage - 3 ||
                            index + 1 ==
                              +data.paginationResults.currentPage + 3) && (
                            <Button
                              variant="outline"
                              className="w-8"
                              disabled
                              key={index}
                            >
                              ...
                            </Button>
                          )}
                        </>
                      )}
                    </div>
                  );
                },
              )}
            </div>

            <Button
              variant="outline"
              className="w-8"
              onClick={() => addPaginationQueries(data.paginationResults.prev)}
              disabled={(+urlParams.get("page") || 1) == 1}
            >
              <div>
                <ChevronRight size={20} strokeWidth={1.5} />
              </div>
            </Button>

            <Button
              variant="outline"
              className="w-8"
              disabled={(+urlParams.get("page") || 1) == 1}
              onClick={() => addPaginationQueries(1)}
            >
              <div>
                <ChevronsRight size={20} strokeWidth={1.5} />
              </div>
            </Button>
          </div>
        </section>
      )}
    </>
  );
}
