import { Button } from "@/src/components/ui/button";
import { BadgeCheck } from "lucide-react";
import Link from "next/link";
import React from "react";

function page() {
  return (
    <div className="h-screen flex flex-col items-center justify-center ltr">
      <div className="flex gap-3 items-center">
        <h1 className="text-3xl">تم تأكيد الدفع بنجاح</h1>
        <BadgeCheck size={32} />
      </div>
      <p className="text-muted-foreground mt-5 w-[500px] text-center">
        سوف يصلك جميع المنتجات التى طلبتها عن طريق موقعنا خلال بضع أيام من الان
        تقدر بحوالى 3 - 5 أيام, يسعدنا تعاملك معنا
      </p>
      <Link href="/">
        <Button variant="secondary" className="ml-2 mt-5 w-32">
          الرئيسية
        </Button>
      </Link>
    </div>
  );
}

export default page;
