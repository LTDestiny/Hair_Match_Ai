import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Language } from "@hairmatch/shared";

export type ThemeMode = "light" | "dark" | "system";

interface PreferencesState {
  language: Language;
  theme: ThemeMode;
  setLanguage: (language: Language) => void;
  setTheme: (theme: ThemeMode) => void;
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      language: "vi",
      theme: "system",
      setLanguage: (language) => set({ language }),
      setTheme: (theme) => set({ theme }),
    }),
    { name: "hairmatch-preferences" },
  ),
);
