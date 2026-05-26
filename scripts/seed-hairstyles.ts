import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  throw new Error("Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY before running seed:hairstyles.");
}

const image =
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80";
const filePath = resolve("supabase/seed/hairstyles.json");
const rows = JSON.parse(await readFile(filePath, "utf8")) as Array<Record<string, unknown>>;

const supabase = createClient(url, key);
const payload = rows.map((row, index) => ({
  ...row,
  thumbnail_url: row.thumbnail_url ?? image,
  image_urls: row.image_urls ?? [image],
  bookmark_count: row.bookmark_count ?? 120 + index * 13,
  is_trending: row.is_trending ?? index % 4 === 0,
  is_published: true,
}));

const { error } = await supabase.from("hairstyles").upsert(payload, { onConflict: "slug" });
if (error) {
  throw error;
}

console.log(`Seeded ${payload.length} hairstyles.`);
