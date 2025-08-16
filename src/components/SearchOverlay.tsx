import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export default function SearchOverlay({ setShowSearch }: any) {
  const [search, setSearch] = useState("");
  const router = useRouter();

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-[rgb(13,13,13,0.4)] backdrop-blur-sm"
        onClick={(e: any) => {
          e.preventDefault();
          e.target.id === "search" ? "" : setSearch(setShowSearch(false));
        }}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (search) {
              setShowSearch(false);
              router.push(`/products?keyword=${search}`);
            }
          }}
          autoComplete="off"
          className="w-fit mt-40 m-auto flex justify-center relative"
          id="search"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="h-5 w-5 xl:mr-2 absolute mr-2 right-1 top-1/2 -translate-y-1/2"
            aria-hidden="true"
            id="search"
          >
            <circle
              cx="11"
              cy="11"
              r="8"
              fill="transparent"
              id="search"
            ></circle>
            <path d="m21 21-4.3-4.3" id="search"></path>
          </svg>
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="outline-none bg-background w-full sm:w-[400px] pl-[60px] pr-10 py-[20px] shadow-lg rounded-lg rounded-l-none border-l-0"
            id="search"
          />
          <Button
            variant="secondary"
            className="h-[41.6px] rounded-lg rounded-r-none border-r-0"
            id="search"
            onClick={() => {
              if (search) {
                setShowSearch(false);
                router.push(`/products?keyword=${search}`);
              }
            }}
          >
            بحث
          </Button>
        </form>
      </div>
    </>
  );
}
