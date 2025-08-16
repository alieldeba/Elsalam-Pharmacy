"use client";

import axios from "axios";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";
import { toast } from "sonner";
import LoadingButton from "@/src/components/LoadingButton";
import { useRouter } from "next/navigation";
import { setCookie } from "cookies-next";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [verifyCode, setVerifyCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordConfirm, setNewPasswordConfirm] = useState("");
  const [isVerifyCode, setIsVerifyCode] = useState(false);
  const [isResetPassword, setIsResetPassword] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const { mutate: sendEmail } = useMutation((e: any) => {
    e.preventDefault();

    setIsLoading(true);

    return axios
      .post(`${process.env.API_URL}/auth/forgot-password`, {
        email,
      })
      .then(() => {
        setIsLoading(false);
        toast.success("تم إرسال كود التأكيد الى بريدك الإلكترونى");

        setIsVerifyCode(true);
      })
      .catch((err) => {
        setIsLoading(false);
        console.log(err);
        toast.error("عذرا حدث خطأ اثناء إرسال الكود");
      });
  });

  const { mutate: sendVerificationCode } = useMutation((e: any) => {
    e.preventDefault();

    setIsLoading(true);

    return axios
      .post(`${process.env.API_URL}/auth/verify-reset-code`, {
        resetCode: verifyCode,
      })
      .then(() => {
        setIsLoading(false);
        toast.success("تم إدخال كود التحقق بنجاح");

        setIsVerifyCode(false);
        setIsResetPassword(true);
      })
      .catch((err) => {
        setIsLoading(false);
        console.log(err);
        toast.error("عذرا الكود غير صحيح");
      });
  });

  const { mutate: resetPassword } = useMutation((e: any): any => {
    e.preventDefault();

    setIsLoading(true);

    if (newPassword !== newPasswordConfirm) {
      return toast.error("كلمة المرور الجديدة لا تطابق تأكيد كلمة المرور");
    }

    return axios
      .put(`${process.env.API_URL}/auth/reset-password`, {
        email,
        newPassword,
        newPasswordConfirm,
      })
      .then((res) => {
        setIsLoading(false);
        toast.success("تم تحديث كلمة المرور الخاصة بك بنجاح");
        setCookie("token", res.data.token, { maxAge: 60 * 60 * 24 });
        router.replace("/");
      })
      .catch((err) => {
        setIsLoading(false);
        console.log(err);
        toast.error("عذرا حدث خطأ ما");
      });
  });

  return (
    <main className="w-full h-screen flex justify-center items-center">
      <section className="grid items-center gap-8 pb-8 pt-6 md:py-8 container max-w-lg">
        <div className="rounded-lg border border-dark bg-card text-card-foreground shadow-sm">
          <div className="flex flex-col p-6 space-y-1 text-center">
            <h3 className="font-semibold tracking-tight text-2xl">
              نسيت كلمة المرور
            </h3>
          </div>
          <div className="p-6 pt-0 grid gap-4">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-dark"></span>
              </div>
            </div>
            <form className="grid gap-4" autoComplete="off">
              <div
                className={`space-y-2 ${
                  isVerifyCode || isResetPassword ? "hidden" : "block"
                }`}
              >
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
              <div
                className={`space-y-2 ${isResetPassword ? "block" : "hidden"}`}
              >
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  كلمة المرور الجديدة
                </label>
                <Input
                  type="password"
                  className="ltr"
                  placeholder="************"
                  name="new password"
                  onChange={(e) => setNewPassword(e.target.value)}
                  value={newPassword}
                />
              </div>
              <div
                className={`space-y-2 ${isResetPassword ? "block" : "hidden"}`}
              >
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  تأكيد كلمة المرور الجديدة
                </label>
                <Input
                  type="password"
                  className="ltr"
                  placeholder="************"
                  name="new password confirmation"
                  onChange={(e) => setNewPasswordConfirm(e.target.value)}
                  value={newPasswordConfirm}
                />
              </div>
              <div className={`space-y-2 ${isVerifyCode ? "block" : "hidden"}`}>
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  تأكيد الكود
                </label>
                <Input
                  type="num"
                  className="ltr"
                  name="code"
                  onChange={(e) => setVerifyCode(e.target.value)}
                  value={verifyCode}
                />
              </div>
              {isLoading ? (
                <LoadingButton />
              ) : (
                <Button
                  onClick={(e) => {
                    // isVerifyCode ? sendVerificationCode(e) : login(e);
                    if (isVerifyCode) {
                      sendVerificationCode(e);
                    } else if (isResetPassword) {
                      resetPassword(e);
                    } else {
                      sendEmail(e);
                    }
                  }}
                >
                  المتابعة
                </Button>
              )}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
