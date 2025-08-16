"use client";

import axios from "axios";
import Link from "next/link";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
const SignInWithGoogleButton = dynamic(
  () => import("@/src/components/SignInWithGoogleButton"),
);
import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";
import { toast } from "sonner";
import dynamic from "next/dynamic";
import LoadingButton from "@/src/components/LoadingButton";
import { useRouter } from "next/navigation";

export default function Signup() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { mutate: signup } = useMutation((e: any) => {
    e.preventDefault();

    setIsLoading(true);

    return axios
      .post(`${process.env.API_URL}/auth/signup`, {
        name,
        email,
        password,
        passwordConfirm: password,
      })
      .then(() => {
        toast.success("تم إنشاء الحساب بنجاح");

        router.replace("/login");
      })
      .catch((err) => {
        console.log(err);
        toast.error("عذرا حدث خطأ اثناء إنشاء الحساب");
      })
      .finally(() => {
        setIsLoading(false);
      });
  });

  return (
    <main className="w-full h-screen flex justify-center items-center">
      <section className="grid items-center gap-8 pb-8 pt-6 md:py-8 container max-w-lg">
        <div className="rounded-lg border border-dark bg-card text-card-foreground shadow-sm">
          <div className="flex flex-col p-6 space-y-1 text-center">
            <h3 className="font-semibold tracking-tight text-2xl">
              إنشاء حساب
            </h3>
          </div>
          <div className="p-6 pt-0 grid gap-4">
            <div className="flex justify-center">
              <SignInWithGoogleButton />
            </div>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-dark"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="text-md bg-background px-3">او عن طريق</span>
              </div>
            </div>
            <form
              className="grid gap-4"
              onSubmit={(e) => signup(e)}
              autoComplete="off"
            >
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  الأسم
                </label>
                <Input
                  className="ltr"
                  placeholder="username"
                  name="name"
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  البريد الإلكترونى
                </label>
                <Input
                  className="ltr"
                  placeholder="example@gmail.com"
                  name="email"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  كلمة المرور
                </label>
                <Input
                  type="password"
                  className="ltr"
                  placeholder="************"
                  name="password"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                />
              </div>
              {isLoading ? <LoadingButton /> : <Button>المتابعة</Button>}
            </form>
          </div>
          <div className="p-6 pt-0 flex flex-wrap items-center justify-between gap-2">
            <div className="text-sm text-muted-foreground">
              <span className="mr-1 hidden sm:inline-block text-grey">
                لديك حساب بالفعل ؟
              </span>
              <Button variant="link" asChild className="p-1">
                <Link
                  href="/login"
                  className="text-primary underline-offset-4 transition-colors hover:underline mr-2"
                >
                  تسجيل الدخول
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
