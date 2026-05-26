import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const openAiKey = process.env.OPENAI_API_KEY;

if (!supabaseUrl || !serviceRoleKey || !openAiKey) {
  throw new Error("Set SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY and OPENAI_API_KEY before generating embeddings.");
}

const supabase = createClient(supabaseUrl, serviceRoleKey);
const { data: hairstyles, error } = await supabase
  .from("hairstyles")
  .select("id,name,description,tags")
  .is("embedding", null)
  .limit(200);

if (error) throw error;

for (const style of hairstyles ?? []) {
  const input = `${style.name}\n${style.description}\n${(style.tags as string[]).join(", ")}`;
  const response = await fetch("https://api.openai.com/v1/embeddings", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${openAiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ model: "text-embedding-3-small", input }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI embedding failed for ${style.id}: ${await response.text()}`);
  }

  const payload = await response.json() as { data: Array<{ embedding: number[] }> };
  const embedding = payload.data[0]?.embedding;
  if (!embedding) {
    throw new Error(`No embedding returned for ${style.id}`);
  }

  const { error: updateError } = await supabase.from("hairstyles").update({ embedding }).eq("id", style.id);
  if (updateError) throw updateError;
  console.log(`Embedded ${style.name}`);
}
