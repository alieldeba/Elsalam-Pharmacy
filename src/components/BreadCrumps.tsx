import Link from "next/link";
import { Button } from "./ui/button";

type breadCrumpsLink = {
  name: any;
  href: string;
};

export default function BreadCrumps({ links }: any) {
  return (
    <nav
      aria-label="breadcrumb"
      className="flex items-center text-sm font-medium"
    >
      {links.map((link: breadCrumpsLink, idx: number) => {
        return (
          <>
            <Button variant="ghost" asChild>
              <Link
                href={link.href}
                className="truncate max-w-[130px] md:max-w-[490px] transition-colors hover:bg-mute py-2 px-3 rounded-md"
              >
                {link.name}
              </Link>
            </Button>
            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={`mx-2 h-4 w-4 rotate-180 ${
                idx === links.length - 1 ? "hidden" : ""
              }`}
              aria-hidden="true"
            >
              <path
                d="M6.1584 3.13508C6.35985 2.94621 6.67627 2.95642 6.86514 3.15788L10.6151 7.15788C10.7954 7.3502 10.7954 7.64949 10.6151 7.84182L6.86514 11.8418C6.67627 12.0433 6.35985 12.0535 6.1584 11.8646C5.95694 11.6757 5.94673 11.3593 6.1356 11.1579L9.565 7.49985L6.1356 3.84182C5.94673 3.64036 5.95694 3.32394 6.1584 3.13508Z"
                fill="currentColor"
                fillRule="evenodd"
                clipRule="evenodd"
              ></path>
            </svg>
          </>
        );
      })}
    </nav>
  );
}
