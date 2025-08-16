import Link from "next/link";
import { Button } from "./ui/button";

export default function SellProducts() {
  return (
    <section className="container max-w-screen-xl mx-auto px-4 md:px-8">
      <section className="grid place-items-center gap-6 rounded-lg border py-16 text-center shadow-sm">
        <h2 className="text-2xl font-medium sm:text-3xl w-fit text-foreground">
          هل تريد بيع منتجاتك على متجرنا؟
        </h2>
        <Button asChild>
          <Link href="dashboard/products">بع منتجك الان</Link>
        </Button>
      </section>
    </section>
  );
}
