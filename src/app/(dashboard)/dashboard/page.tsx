"use client";

import DashboardAside from "@/src/components/DashboardAside";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Separator } from "@/src/components/ui/separator";
import { axiosAuth } from "@/src/lib/axios";
import { arNumber, egp } from "@/src/lib/utils";
import { SectionIcon } from "@radix-ui/react-icons";
import { useQuery } from "@tanstack/react-query";
import { BoxIcon, DollarSign, ListOrdered, Users } from "lucide-react";
import { toast } from "sonner";

export default function Dashboard() {
  const info = useQuery({
    queryKey: ["info"],
    queryFn: () =>
      axiosAuth
        .get("/info")
        .then((res) => res.data)
        .catch((err) => toast.error(err)),
  });

  return (
    <main className="grid w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <DashboardAside active="dashboard" />
      <div className="w-full px-5 m-auto md:m-0 grid gap-2 md:grid-cols-2 lg:gap-4 lg:grid-cols-4">
        <Card x-chunk="dashboard-01-chunk-0" className="h-36">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              إجمالى الطلبات
            </CardTitle>
            <ListOrdered className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {" "}
              {info?.data?.orders ? arNumber(info?.data?.orders) : "..."}
            </div>
            <Separator className="mt-5" />
            {/* <p className="text-xs text-muted-foreground">+20.1% منذ اخر شهر</p> */}
          </CardContent>
        </Card>
        <Card x-chunk="dashboard-01-chunk-0" className="h-36">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالى الدخل</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {" "}
              {info?.data?.totalIncome ? egp(info?.data?.totalIncome) : "..."}
            </div>
            <Separator className="mt-5" />
            {/* <p className="text-xs text-muted-foreground">+20.1% منذ اخر شهر</p> */}
          </CardContent>
        </Card>
        <Card x-chunk="dashboard-01-chunk-1" className="h-36">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              عدد المستخدمين
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {info?.data?.users ? arNumber(info?.data?.users) : "..."}
            </div>
            <Separator className="mt-5" />
            {/* <p className="text-xs text-muted-foreground">+180.1% منذ اخر شهر</p> */}
          </CardContent>
        </Card>
        <Card x-chunk="dashboard-01-chunk-2" className="h-36">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">عدد المنتجات</CardTitle>
            <BoxIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {info?.data?.products ? arNumber(info?.data?.products) : "..."}
            </div>
            <Separator className="mt-5" />
            {/* <p className="text-xs text-muted-foreground">+19% منذ اخر شهر</p> */}
          </CardContent>
        </Card>
        <Card x-chunk="dashboard-01-chunk-3" className="h-36">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">عدد الاقسام</CardTitle>
            <SectionIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {info?.data?.categories
                ? arNumber(info?.data?.categories)
                : "..."}
            </div>
            <Separator className="mt-5" />
            {/* <p className="text-xs text-muted-foreground">+201 منذ اخر ساعة</p> */}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
