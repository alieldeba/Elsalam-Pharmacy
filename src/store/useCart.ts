import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Cart, Product } from "../types";

interface CartStore {
  cart: any;
  updateCart: (newCart: Cart | null) => void;
}

export const useCart = create<CartStore>()(
  persist(
    (set) => ({
      cart: null,
      updateCart: (newCart) =>
        set(() => ({
          cart: newCart,
        })),
    }),
    { name: "cart" }
  )
);
