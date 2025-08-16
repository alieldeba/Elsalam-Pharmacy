import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function egp(
  number: number,
  notation?: "standard" | "scientific" | "engineering" | "compact",
) {
  return new Intl.NumberFormat("ar-EG", {
    style: "currency",
    currency: "EGP",
    notation: notation,
  })
    .format(number)
    .replace("٫", ".");
}

export function arNumber(number: number) {
  return new Intl.NumberFormat("ar-EG").format(number).replace("٫", ".");
}

export function minifyText(text: string) {
  text = text.replace(/\s+/g, " ");
  text = text.trim();
  return text;
}

export function cartLength(cartItems: any) {
  let length = 0;

  cartItems.forEach((product: any) => {
    length += product.quantity;
  });

  return length;
}

export function isMacOs() {
  if (typeof window === "undefined") return false;

  return window.navigator.userAgent.includes("Mac");
}
