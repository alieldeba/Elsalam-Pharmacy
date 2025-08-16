import { persist } from "zustand/middleware";
import { create } from "zustand";
import { User } from "../types";

interface UserStore {
  user: User | null;
  updateUser: (userData: User | null) => void;
}

export const useUser = create<UserStore>()((set) => ({
  user: null,
  updateUser: (userData) =>
    set(() => ({
      user: userData,
    })),
}));
