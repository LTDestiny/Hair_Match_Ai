import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { UserProfile } from "@/types/domain";

interface AuthState {
  user: UserProfile | null;
  isInitializing: boolean;
  setUser: (user: UserProfile | null) => void;
  setInitializing: (isInitializing: boolean) => void;
  signInDemo: () => void;
  signOutLocal: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isInitializing: false,
      setUser: (user) => set({ user }),
      setInitializing: (isInitializing) => set({ isInitializing }),
      signInDemo: () =>
        set({
          user: {
            id: "demo-user",
            email: "demo@hairmatch.ai",
            displayName: "Demo User",
            isPremium: false,
          },
        }),
      signOutLocal: () => set({ user: null }),
    }),
    { name: "hairmatch-auth" },
  ),
);
