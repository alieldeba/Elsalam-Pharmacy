import { ReloadIcon } from "@radix-ui/react-icons";
import { Button } from "./ui/button";

export default function LoadingButton({ className }: { className?: String }) {
  return (
    <Button disabled className={`w-full gap-2 ${className}`}>
      يرجى الإنتظار
      <ReloadIcon className="mr-2 h-4 w-4 animate-spin" />
    </Button>
  );
}
