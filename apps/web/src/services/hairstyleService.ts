import { expandedDemoHairstyles } from "@/data/hairstyles";
import { isSupabaseConfigured, supabase } from "@/services/supabase";
import type { Hairstyle } from "@/types/domain";

type HairstyleRow = Omit<Hairstyle, "celebrity_references"> & {
  celebrity_references?: string[] | null;
};

function normalize(row: HairstyleRow): Hairstyle {
  return {
    ...row,
    celebrity_references: row.celebrity_references ?? [],
  };
}

export async function getHairstyles(): Promise<Hairstyle[]> {
  if (!isSupabaseConfigured) {
    return expandedDemoHairstyles;
  }

  const { data, error } = await supabase
    .from("hairstyles")
    .select("id,name,name_en,slug,description,gender,length,suitable_face_shapes,unsuitable_face_shapes,tags,maintenance_level,styling_time_minutes,wash_frequency,thumbnail_url,image_urls,celebrity_references,bookmark_count,is_trending")
    .eq("is_published", true)
    .order("bookmark_count", { ascending: false });

  if (error) {
    return expandedDemoHairstyles;
  }

  return (data as HairstyleRow[]).map(normalize);
}

export async function getHairstyleBySlug(slug: string): Promise<Hairstyle | undefined> {
  const styles = await getHairstyles();
  return styles.find((style) => style.slug === slug);
}
