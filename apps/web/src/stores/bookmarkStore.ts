import { create } from "zustand";
import { persist } from "zustand/middleware";

interface BookmarkState {
  hairstyleIds: string[];
  toggle: (hairstyleId: string) => void;
  isBookmarked: (hairstyleId: string) => boolean;
}

export const useBookmarkStore = create<BookmarkState>()(
  persist(
    (set, get) => ({
      hairstyleIds: [],
      toggle: (hairstyleId) =>
        set((state) => ({
          hairstyleIds: state.hairstyleIds.includes(hairstyleId)
            ? state.hairstyleIds.filter((id) => id !== hairstyleId)
            : [hairstyleId, ...state.hairstyleIds],
        })),
      isBookmarked: (hairstyleId) => get().hairstyleIds.includes(hairstyleId),
    }),
    { name: "hairmatch-bookmarks" },
  ),
);
