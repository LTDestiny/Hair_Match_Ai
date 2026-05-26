import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/queryClient";
import { getHairstyleBySlug, getHairstyles } from "@/services/hairstyleService";

export function useHairstyles() {
  return useQuery({
    queryKey: queryKeys.hairstyles.all,
    queryFn: getHairstyles,
  });
}

export function useHairstyle(slug: string) {
  return useQuery({
    queryKey: queryKeys.hairstyles.detail(slug),
    queryFn: () => getHairstyleBySlug(slug),
  });
}
