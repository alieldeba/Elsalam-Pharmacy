import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Home,
  LineChart,
  Package,
  Package2,
  PanelLeft,
  PlusCircle,
  Search,
  Settings,
  ShoppingCart,
  Upload,
  Users2,
} from "lucide-react";

import { Badge } from "@/src/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/src/components/ui/breadcrumb";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { Sheet, SheetContent, SheetTrigger } from "@/src/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";
import { Textarea } from "@/src/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/src/components/ui/toggle-group";
import {
  TooltipProvider,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/src/components/ui/tooltip";

export default function NewProduct() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          <div className="mx-auto grid max-w-[59rem] flex-1 auto-rows-max gap-4">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon" className="h-7 w-7">
                <Link href="/dashboard/products">
                  <ChevronRight className="h-4 w-4" />
                </Link>
                <span className="sr-only">الرجوع</span>
              </Button>
              <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
                إضافة منتج جديد
              </h1>
              <div className="hidden items-center gap-2 md:ml-auto md:flex">
                <Button variant="outline" size="sm">
                  إلغاء
                </Button>
                <Button size="sm">حفظ المنتج</Button>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-[1fr_250px] lg:grid-cols-3 lg:gap-8">
              <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
                <Card x-chunk="dashboard-07-chunk-0">
                  <CardHeader>
                    <CardTitle>تفاصيل منتجك</CardTitle>
                    <CardDescription>
                      قم بإضافة تفاصيل منتجك بسهولة.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-6">
                      <div className="grid gap-3">
                        <Label htmlFor="name">الاسم</Label>
                        <Input
                          id="name"
                          type="text"
                          className="w-full"
                          placeholder="ايفون 15 برو ماكس بشاحن و سماعة أصلية"
                        />
                      </div>
                      <div className="grid gap-3">
                        <Label htmlFor="description">الوصف</Label>
                        <Textarea
                          id="description"
                          placeholder="يتسم تصميم شاشة iPhone 15 بزوايا مدورة تكمّلها روعة المنحنيات، في إطار مستطيل الشكل. وعندما تقاس الشاشة كمستطيل بالشكل القياسي، يكون مقاسها 6.12 إنش قطرياً (المساحة الفعلية القابلة للمشاهدة أقل)."
                          className=" min-h-[13.5rem] max-h-[13.5rem]"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card x-chunk="dashboard-07-chunk-2">
                  <CardHeader>
                    <CardTitle>قسم المنتج</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-6 sm:grid-cols-3">
                      <div className="grid gap-3">
                        <Label htmlFor="category">القسم</Label>
                        <Select>
                          <SelectTrigger id="category" aria-label="إختر القسم">
                            <SelectValue placeholder="إختر القسم" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="clothing">ملابس</SelectItem>
                            <SelectItem value="electronics">
                              الإلكترونيات
                            </SelectItem>
                            <SelectItem value="accessories">
                              الإكسسوارات
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-3">
                        <Label htmlFor="subcategory">
                          القسم الثانوى (إختيارى)
                        </Label>
                        <Select>
                          <SelectTrigger
                            id="subcategory"
                            aria-label="إختر القسم الثانوى"
                          >
                            <SelectValue placeholder="إختر القسم الثانوى" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="t-shirts">قميص</SelectItem>
                            <SelectItem value="hoodies">هودى</SelectItem>
                            <SelectItem value="sweatshirts">
                              سويت شيرت
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
                <Card x-chunk="dashboard-07-chunk-3">
                  <CardHeader>
                    <CardTitle>حالة منتجك</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-6">
                      <div className="grid gap-3">
                        <Label htmlFor="status">الحالة</Label>
                        <Select>
                          <SelectTrigger
                            id="status"
                            aria-label="إختر حالة منتجك"
                          >
                            <SelectValue placeholder="إختر حالة منتجك" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="available">متاح</SelectItem>
                            <SelectItem value="sold">مُباع</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card
                  className="overflow-hidden"
                  x-chunk="dashboard-07-chunk-4"
                >
                  <CardHeader>
                    <CardTitle>صور المنتج</CardTitle>
                    <CardDescription>
                      قم بإضافة جميع صور منتجك بسهولة.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-2">
                      <Image
                        alt="Product image"
                        className="aspect-square w-full rounded-md object-cover"
                        height="300"
                        src="/placeholder.svg"
                        width="300"
                      />
                      <div className="grid grid-cols-3 gap-2">
                        <button>
                          <Image
                            alt="Product image"
                            className="aspect-square w-full rounded-md object-cover"
                            height="84"
                            src="/placeholder.svg"
                            width="84"
                          />
                        </button>
                        <button>
                          <Image
                            alt="Product image"
                            className="aspect-square w-full rounded-md object-cover"
                            height="84"
                            src="/placeholder.svg"
                            width="84"
                          />
                        </button>
                        <button className="flex aspect-square w-full items-center justify-center rounded-md border border-dashed">
                          <Upload className="h-4 w-4 text-muted-foreground" />
                          <span className="sr-only">رفع</span>
                        </button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                {/* <Card x-chunk="dashboard-07-chunk-5">
                  <CardHeader>
                    <CardTitle>Archive Product</CardTitle>
                    <CardDescription>
                      Lipsum dolor sit amet, consectetur adipiscing elit.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div></div>
                    <Button size="sm" variant="secondary">
                      Archive Product
                    </Button>
                  </CardContent>
                </Card> */}
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 md:hidden">
              <Button size="sm" className="w-full">
                حفظ المنتج
              </Button>
              <Button variant="outline" size="sm" className="w-full">
                إلغاء
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
