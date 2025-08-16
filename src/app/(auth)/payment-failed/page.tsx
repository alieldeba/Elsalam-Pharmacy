import { Button } from "@/src/components/ui/button";
import { BadgeAlert } from "lucide-react";
import Link from "next/link";
import React from "react";

function page() {
  return (
    <div className="h-screen flex flex-col items-center justify-center ltr">
      <div className="flex gap-3 items-center">
        <h1 className="text-3xl">حدث خطأ أثناء الدفع</h1>
        <BadgeAlert size={32} />
      </div>
      <p className="text-muted-foreground mt-5 w-[500px] text-center">
        عذرا لقد حدث خطأ أثناء دفع القيمة المطلوبة للبدء فى توصيل المنتجات, هذه
        المشكلة عادة تكون بسبب إلغاء عملية الشراء او خطأ من السيرفر يرجى
        المحاولة مرة أخرى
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
