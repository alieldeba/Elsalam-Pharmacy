"use client";

import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { axiosAuth } from "@/src/lib/axios";
import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import LoadingButton from "@/src/components/LoadingButton";

function NewCategory() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const { mutate, isLoading } = useMutation((e: any) => {
    e.preventDefault();
    return axiosAuth
      .post("/categories", {
        name,
      })
      .then(() => {
        toast.success("تم إضافة القسم بنجاح");
        router.replace("/dashboard/categories");
      })
      .catch((err) => toast.error(err.message));
  });

  return (
    <main className="flex items-center justify-center min-h-screen">
      <Card x-chunk="dashboard-07-chunk-0" className="min-w-[30rem]">
        <CardHeader>
          <CardTitle>تفاصيل القسم</CardTitle>
          <CardDescription>قم بإضافة تفاصيل القسم بسهولة.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => mutate(e)} className="grid gap-6">
            <div className="grid gap-3">
              <Label htmlFor="name">الاسم</Label>
              <Input
                id="name"
                type="text"
                className="w-full"
                placeholder="الملابس"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="description">الوصف (إختيارى)</Label>
              <Textarea
                id="description"
                placeholder="يمكنك هنا كتابة وصف قصير للقسم الذى أنشأته"
                className=" min-h-[13.5rem] max-h-[13.5rem]"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            {isLoading ? <LoadingButton /> : <Button>إضافة</Button>}
          </form>
        </CardContent>
      </Card>
    </main>
  );
}

export default NewCategory;
