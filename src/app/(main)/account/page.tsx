"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/src/components/ui/alert-dialog";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/src/components/ui/avatar";
import { useRef, useState } from "react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
const NotAuth = dynamic(() => import("@/src/components/NotAuth"));
import { Separator } from "@radix-ui/react-separator";
import axios from "axios";
import { connectToSupabase } from "@/src/config/supabase";
import { deleteCookie, getCookie } from "cookies-next";
import { toast } from "sonner";
import { useUser } from "@/src/store/useUser";
import dynamic from "next/dynamic";
import LoadingButton from "@/src/components/LoadingButton";
import { useRouter } from "next/navigation";

const { v4: uuidv4 } = require("uuid");

export default function Profile() {
  const { user, updateUser } = useUser();

  const router = useRouter();

  const [image, setImage] = useState<string>();
  const fileInput = useRef<HTMLInputElement>(null);

  const [username, setUsername] = useState<string | undefined>("");
  const [email, setEmail] = useState<string | undefined>("");

  const [oldPassword, setOldPassword] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [newPasswordVerification, setNewPasswordVerification] =
    useState<string>("");

  const [isRendered, setIsRendered] = useState<boolean>(false);

  const [isLoadingUserImage, setIsLoadingUserImage] = useState<boolean>(false);
  const [isLoadingUserData, setIsLoadingUserData] = useState<boolean>(false);
  const [isLoadingUserPassword, setIsLoadingUserPassword] =
    useState<boolean>(false);

  if (user && !isRendered) {
    setIsRendered(true);
    setUsername(user?.name);
    setEmail(user?.email);
  }

  const handleFileUpload = async (e: any) => {
    e.preventDefault();

    const filename = `users-${uuidv4()}.jpeg`;

    // Get the uploaded image file.
    const file = e.target.files[0];

    // Create a new FormData object.
    const formData: any = new FormData();

    // Append the image file to the FormData object.
    formData.append("image", file);

    const image = await formData.get("image")?.arrayBuffer();

    const supabase = connectToSupabase();

    const { error } = await supabase.storage
      .from("users")
      .upload(filename, image);

    const imageUrl = await supabase.storage
      .from("users")
      .getPublicUrl(filename);

    console.log(imageUrl.data.publicUrl);

    if (error) {
      console.log(error);
    }

    setImage(imageUrl.data.publicUrl);
  };

  function updateUserImage() {
    setIsLoadingUserImage(true);

    axios
      .put(
        `${process.env.API_URL}/users/me`,
        {
          image,
        },
        {
          headers: {
            Authorization: `Bearer ${getCookie("token")}`,
          },
        },
      )
      .then((res) => {
        updateUser(res.data);
        toast.success("تم تحديث صورة الملف الشخصى الخاصة بك");
        setImage("");
      })
      .catch((err) => {
        console.log(err);
        toast.error("عذرا لم يتم تحديث صورة الملف الشخصى الخاصة بك.");
      })
      .finally(() => {
        setIsLoadingUserImage(false);
      });
  }

  function updateUserData() {
    setIsLoadingUserData(true);
    axios
      .put(
        `${process.env.API_URL}/users/me`,
        {
          name: username,
          email: email,
        },
        {
          headers: {
            Authorization: `Bearer ${getCookie("token")}`,
          },
        },
      )
      .then((res) => {
        updateUser(res.data);

        toast.success("تم تحديث البيانات الخاصة بك");

        router.refresh();
      })
      .catch((err) => {
        console.log(err);
        toast.error("عذرا لم يتم تحديث الملف الشخصى الخاص بك.");
      })
      .finally(() => {
        setIsLoadingUserData(false);
      });
  }

  function updateUserPassword() {
    setIsLoadingUserPassword(true);

    if (newPassword !== newPasswordVerification) {
      setIsLoadingUserPassword(false);
      return toast.error("عذرا لم يتم تحديث كلمة المرور الخاصة بك.");
    }

    axios
      .put(
        `${process.env.API_URL}/users/me/change-password`,
        {
          oldPassword,
          newPassword,
          newPasswordConfirm: newPasswordVerification,
        },
        {
          headers: {
            Authorization: `Bearer ${getCookie("token")}`,
          },
        },
      )
      .then(() => {
        toast.success("تم تحديث كلمة المرور الخاصة بك");
        setOldPassword("");
        setNewPassword("");
        setNewPasswordVerification("");
      })
      .catch((err) => {
        console.log(err);
        toast.error("عذرا لم يتم تحديث كلمة المرور الخاصة بك.");
      })
      .finally(() => {
        setIsLoadingUserPassword(false);
      });
  }

  function deleteUser() {
    axios
      .delete(`${process.env.API_URL}/users/me/delete`, {
        headers: {
          Authorization: `Bearer ${getCookie("token")}`,
        },
      })
      .then(() => {
        toast.success("تم حذف حسابك بنجاح");
        deleteCookie("token");
        updateUser(null);
      })
      .catch((err) => {
        toast.error("عذرا حدث خطأ أثناء محاولة حذف حسابك");
        console.log(err);
      });
  }

  return (
    <>
      {user ? (
        <main className="max-w-screen-xl px-4 md:px-8 m-auto">
          <section className="mb-5">
            <h3 className="text-3xl">حسابك</h3>
            <p className="text-muted-foreground">
              قم بإدارة تفاصيلك، وعرض حالتك، وتغيير كلمة المرور الخاصة بك
            </p>
          </section>
          <div className="flex flex-col gap-7">
            <section className="border w-full p-5">
              <h3 className="text-2xl">الصورة الشخصية</h3>
              <Separator className="border my-5" />
              <div className="flex items-center flex-col sm:flex-row sm:items-end gap-5">
                <Avatar className="rounded-none w-28 h-28 border">
                  <AvatarImage
                    src={user?.image}
                    alt={user?.name}
                    className="bg-white"
                  />
                  <AvatarFallback className="font-bold capitalize text-2xl">
                    {user?.name[0].toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col justify-end gap-5 w-48 text-center text-yellow">
                  <h4 className="select-none">
                    نحن ننصح بإستخدام صورة فى ابعاد 512 × 512
                  </h4>
                  <Button onClick={() => fileInput.current?.click()}>
                    رفع صورة
                  </Button>
                  <Input
                    type="file"
                    ref={fileInput}
                    onChange={(e) => handleFileUpload(e)}
                    className="hidden"
                  />
                </div>
              </div>
              <Separator className="border my-5" />
              {isLoadingUserImage ? (
                <LoadingButton className="w-full sm:w-56" />
              ) : (
                <Button
                  disabled={!image}
                  onClick={() => updateUserImage()}
                  className="w-full sm:w-56"
                >
                  تحديث الصورة الشخصية
                </Button>
              )}
            </section>
            <section className="border w-full p-5 flex flex-col gap-5">
              <h3 className="text-2xl">المعلومات الشخصية</h3>
              <Separator className="border" />
              <div className="flex flex-col md:flex-row gap-5">
                <div className="flex flex-col gap-2 w-full">
                  <label>الاسم</label>
                  <Input
                    type="text"
                    className="bg-white text-black ltr"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="username"
                  />
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <label>البريد الالكترونى</label>
                  <Input
                    type="email"
                    className="bg-white text-black ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@gmail.com"
                  />
                </div>
              </div>
              <Separator className="border" />
              {isLoadingUserData ? (
                <LoadingButton className="w-full sm:w-56" />
              ) : (
                <Button
                  disabled={
                    !username ||
                    !email ||
                    (user.name === username && user.email === email)
                  }
                  onClick={() => updateUserData()}
                  className="w-full sm:w-56"
                >
                  تحديث البيانات الشخصية
                </Button>
              )}
            </section>
            <section className="border w-full p-5 flex flex-col gap-5">
              <h3 className="text-2xl">تغيير كلمة المرور</h3>
              <Separator className="border" />
              <div className="flex flex-col md:flex-row gap-5">
                <div className="flex flex-col gap-2 w-full">
                  <h3>كلمة المرور القديمة</h3>
                  <Input
                    type="password"
                    className="bg-white text-black ltr"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    placeholder="************"
                  />
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <h3>كلمة المرور الجديدة</h3>
                  <Input
                    type="password"
                    className="bg-white text-black ltr"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="************"
                  />
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <h3>تأكيد كلمة المرور الجديدة</h3>
                  <Input
                    type="password"
                    className="bg-white text-black ltr"
                    value={newPasswordVerification}
                    onChange={(e) => setNewPasswordVerification(e.target.value)}
                    placeholder="************"
                  />
                </div>
              </div>
              <Separator className="border" />
              {isLoadingUserPassword ? (
                <LoadingButton className="w-full sm:w-56" />
              ) : (
                <Button
                  disabled={
                    !oldPassword || !newPassword || !newPasswordVerification
                  }
                  onClick={() => updateUserPassword()}
                  className="w-full sm:w-56"
                >
                  تحديث كلمة المرور
                </Button>
              )}
            </section>
            <section className="border w-full p-5 flex flex-col gap-5">
              <h3 className="text-2xl">حذف الحساب</h3>
              <Separator className="border" />
              <div className="flex flex-col gap-5">
                <p className="w-full md:w-1/2 text-muted-foreground">
                  يؤدى هذا القرار الى حذف حسابك نهائياً و لن تستطيع تسجيل الدخول
                  إليه مجددا هذا القرار لن تستطيع الرجوع عنه لاحقاَ.
                </p>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="w-full sm:w-56">
                      حذف الحساب
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle className="flex justify-start">
                        هل أنت متأكد من انك تريد حذف حسابك؟
                      </AlertDialogTitle>
                      <AlertDialogDescription className="text-right rtl">
                        سيؤدى هذا القرار الى حذف حسابك نهائياً و لن تستطيع تسجيل
                        الدخول إليه مجددا هذا القرار لن تستطيع الرجوع عنه
                        لاحقاَ.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="block gap-2 justify-end">
                      <AlertDialogAction
                        onClick={() => deleteUser()}
                        className="ml-2"
                      >
                        متابعة
                      </AlertDialogAction>
                      <AlertDialogCancel>إلغاء</AlertDialogCancel>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </section>
          </div>
        </main>
      ) : (
        <NotAuth />
      )}
    </>
  );
}
