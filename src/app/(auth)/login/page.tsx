"use client";

import axios from "axios";
import Link from "next/link";
import { useState } from "react";
import { setCookie } from "cookies-next";
import { useMutation } from "@tanstack/react-query";
const SignInWithGoogleButton = dynamic(
  () => import("@/src/components/SignInWithGoogleButton"),
);
import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";
import { toast } from "sonner";
import { useUser } from "@/src/store/useUser";
import dynamic from "next/dynamic";
import LoadingButton from "@/src/components/LoadingButton";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const { updateUser } = useUser();

  const { mutate: login } = useMutation((e: any) => {
    e.preventDefault();

    setIsLoading(true);

    return axios
      .post(`${process.env.API_URL}/auth/login`, {
        email,
        password,
      })
      .then((res) => {
        setIsLoading(false);
        const token = res.data.token;
        updateUser(res.data.data);
        setCookie("token", token, { maxAge: 60 * 60 * 24 });
        toast.success("تم تسجيل الدخول بنجاح");

        router.replace("/");
      })
      .catch((err) => {
        setIsLoading(false);
        console.log(err);
        toast.error("عذرا حدث خطأ اثناء تسجيل الدخول");
      });
  });

  return (
    <main className="w-full h-screen flex justify-center items-center">
      <section className="grid items-center gap-8 pb-8 pt-6 md:py-8 container max-w-lg">
        <div className="rounded-lg border border-dark bg-card text-card-foreground shadow-sm">
          <div className="flex flex-col p-6 space-y-1 text-center">
            <h3 className="font-semibold tracking-tight text-2xl">
              تسجيل الدخول
            </h3>
          </div>
          <div className="p-6 pt-0 grid gap-4">
            {/* <div className="flex justify-center">
              <SignInWithGoogleButton />
            </div> */}
            {/* <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-dark"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="text-md bg-background px-3 text-grey">
                  او عن طريق
                </span>
              </div>
            </div> */}
            <form
              className="grid gap-4"
              onSubmit={(e) => login(e)}
              autoComplete="off"
            >
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  البريد الإلكترونى
                </label>
                <Input
                  type="email"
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
              {isLoading ? (
                <LoadingButton />
              ) : (
                <Button onClick={(e) => login(e)}>المتابعة</Button>
              )}
            </form>
          </div>
          <div className="p-6 pt-0 flex flex-wrap items-center justify-between gap-2">
            <div className="text-sm text-muted-foreground">
              <span className="mr-1 hidden sm:inline-block text-grey">
                ليس لديك حساب ؟
              </span>
              <Button variant="link" className="p-2" asChild>
                <Link href="/signup">إنشاء حساب</Link>
              </Button>
            </div>
            <Button variant="link" asChild>
              <Link href="/forgot-password">نسيت كلمه المرور</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
