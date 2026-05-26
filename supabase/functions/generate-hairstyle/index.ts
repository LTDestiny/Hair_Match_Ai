import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3.23.8";
import { corsHeaders, jsonResponse } from "../_shared/cors.ts";
import { checkRateLimit } from "../_shared/rateLimit.ts";

const requestSchema = z.object({
  image_storage_path: z.string().min(1),
  hairstyle_prompt: z.string().min(6).max(600),
  background_mode: z.enum(["keep_original", "white"]).default("keep_original"),
});

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "METHOD_NOT_ALLOWED", message: "Only POST is supported." }, 405);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  if (!supabaseUrl || !serviceRoleKey || !anonKey) {
    return jsonResponse({ error: "MISSING_ENV", message: "Supabase function environment is incomplete." }, 500);
  }

  const authHeader = req.headers.get("Authorization");
  if (!authHeader) {
    return jsonResponse({ error: "UNAUTHORIZED", message: "Missing Authorization header." }, 401);
  }

  const authClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: userData, error: userError } = await authClient.auth.getUser();
  if (userError || !userData.user) {
    return jsonResponse({ error: "UNAUTHORIZED", message: "Invalid user token." }, 401);
  }

  if (!checkRateLimit(`generate-hairstyle:${userData.user.id}`, 5, 60_000)) {
    return jsonResponse({ error: "RATE_LIMITED", message: "Bạn đã tạo ảnh quá nhanh. Vui lòng thử lại sau." }, 429);
  }

  const body = await req.json().catch(() => null);
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse({ error: "INVALID_PAYLOAD", message: parsed.error.issues[0]?.message ?? "Invalid payload." }, 400);
  }

  const admin = createClient(supabaseUrl, serviceRoleKey);
  const { data: signedUrlData, error: signedError } = await admin.storage
    .from("user-uploads")
    .createSignedUrl(parsed.data.image_storage_path, 60 * 60);

  if (signedError || !signedUrlData?.signedUrl) {
    return jsonResponse({ error: "IMAGE_NOT_FOUND", message: signedError?.message ?? "Could not sign image URL." }, 404);
  }

  const openAiKey = Deno.env.get("OPENAI_API_KEY");
  if (!openAiKey) {
    return jsonResponse({
      id: crypto.randomUUID(),
      generated_image_url: signedUrlData.signedUrl,
      is_mock: true,
      created_at: new Date().toISOString(),
    });
  }

  const sourceResponse = await fetch(signedUrlData.signedUrl);
  if (!sourceResponse.ok) {
    return jsonResponse({ error: "IMAGE_FETCH_FAILED", message: "Could not fetch uploaded image." }, 500);
  }

  const sourceBlob = await sourceResponse.blob();
  const formData = new FormData();
  formData.append("model", "gpt-image-1");
  formData.append(
    "prompt",
    [
      "Edit this ID-style portrait photo.",
      `Create this hairstyle: ${parsed.data.hairstyle_prompt}.`,
      "Preserve the person's exact face identity, facial expression, skin tone, pose, clothing, and camera framing.",
      "Only change the hair shape, volume, and styling. Do not alter eyes, nose, mouth, jawline, body, clothes, or accessories.",
      parsed.data.background_mode === "white"
        ? "Replace the background with a clean plain white studio background."
        : "Keep the original background unchanged.",
      "Photorealistic result, suitable for a 3x4 ID portrait preview.",
    ].join(" "),
  );
  formData.append("image", new File([sourceBlob], "portrait.jpg", { type: sourceBlob.type || "image/jpeg" }));
  formData.append("size", "1024x1536");

  const editResponse = await fetch("https://api.openai.com/v1/images/edits", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${openAiKey}`,
    },
    body: formData,
  });

  if (!editResponse.ok) {
    return jsonResponse({ error: "IMAGE_GENERATION_FAILED", message: await editResponse.text() }, 502);
  }

  const payload = (await editResponse.json()) as { data?: Array<{ b64_json?: string }> };
  const base64 = payload.data?.[0]?.b64_json;
  if (!base64) {
    return jsonResponse({ error: "IMAGE_GENERATION_FAILED", message: "No image returned from provider." }, 502);
  }

  return jsonResponse({
    id: crypto.randomUUID(),
    generated_image_url: `data:image/png;base64,${base64}`,
    is_mock: false,
    created_at: new Date().toISOString(),
  });
});
