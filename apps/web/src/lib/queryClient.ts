import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  },
});

export const queryKeys = {
  hairstyles: {
    all: ["hairstyles"] as const,
    detail: (slug: string) => ["hairstyles", slug] as const,
  },
  analyses: {
    all: ["analyses"] as const,
    detail: (id: string) => ["analyses", id] as const,
  },
  bookmarks: ["bookmarks"] as const,
} as const;
