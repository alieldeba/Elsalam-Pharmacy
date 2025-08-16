import Link from "next/link";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

export default function Hero() {
  return (
    <div className="bg-background">
      <section className="relative">
        <div className="relative z-10 max-w-screen-xl mx-auto px-4 py-28 md:px-8 sm:mt-6 md:mt-12">
          <div className="space-y-5 max-w-4xl mx-auto text-center">
            <div className="text-yellow font-bold flex items-center gap-3 justify-center">
              <Separator className="w-6 md:w-24" />
              <p>ابحث عن كل ما تحتاجه في مكان واحد</p>
              <Separator className="w-6 md:w-24" />
            </div>
            <h2 className="text-3xl sm:text-4xl text-yellow font-extrabold mx-auto md:text-5xl">
              تسوق الآن إلكترونياً بسهولة فقط كل ما هو عليك هو بدء التسوق و
              الشراء من منتجاتنا و الإستمتاع بالخصومات
            </h2>
            <p className="max-w-2xl text-xs sm:text-lg  md:text-lg mx-auto text-muted-foreground">
              موقعنا الإلكتروني هو وجهتك الأولى للتسوق عبر الإنترنت. لدينا
              مجموعة واسعة من المنتجات التي تناسب جميع الاحتياجات والميزانيات.
              سواء كنت تبحث عن ملابس أو إلكترونيات أو منتجات منزلية أو أي شيء
              آخر، فنحن على يقين من أنك ستجد ما تبحث عنه.
            </p>
            <div className="flex w-fit m-auto gap-2">
              <Button className="gap-2" asChild>
                <Link href="/products">إبدأ الشراء الآن</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
