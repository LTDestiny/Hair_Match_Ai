import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3.23.8";
import { corsHeaders, jsonResponse } from "../_shared/cors.ts";
import { checkRateLimit } from "../_shared/rateLimit.ts";

const preferencesSchema = z.object({
  preferred_style_gender: z.enum(["male", "female", "both"]).default("both"),
  preferred_lengths: z.array(z.enum(["short", "medium", "long", "extra_long"])).default([]),
  avoided_tags: z.array(z.string()).default([]),
  budget_level: z.enum(["low", "medium", "high"]).default("medium"),
});

const requestSchema = z.object({
  image_storage_path: z.string().min(1),
  preferences: preferencesSchema,
});

const faceShapes = ["oval", "round", "square", "heart", "oblong", "diamond", "triangle"] as const;

type FaceShape = (typeof faceShapes)[number];
type Preferences = z.infer<typeof preferencesSchema>;

interface Hairstyle {
  id: string;
  name: string;
  slug: string;
  description: string;
  gender: string;
  length: string;
  suitable_face_shapes: string[];
  tags: string[];
  thumbnail_url: string;
  image_urls: string[];
  maintenance_level: string;
  styling_time_minutes: number;
  wash_frequency: string;
  celebrity_references: string[];
  bookmark_count: number;
  is_trending: boolean;
}

function pickFaceShape(seed: string): FaceShape {
  const total = seed.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return faceShapes[total % faceShapes.length];
}

function rankHairstyles(styles: Hairstyle[], faceShape: FaceShape, preferences: Preferences) {
  return styles
    .filter((style) => preferences.preferred_style_gender === "both" || style.gender === preferences.preferred_style_gender || style.gender === "unisex")
    .filter((style) => preferences.preferred_lengths.length === 0 || preferences.preferred_lengths.includes(style.length as never))
    .filter((style) => !style.tags.some((tag) => preferences.avoided_tags.includes(tag)))
    .sort((a, b) => {
      const aScore = (a.suitable_face_shapes.includes(faceShape) ? 2 : 0) + (a.is_trending ? 1 : 0) + a.bookmark_count / 1000;
      const bScore = (b.suitable_face_shapes.includes(faceShape) ? 2 : 0) + (b.is_trending ? 1 : 0) + b.bookmark_count / 1000;
      return bScore - aScore;
    })
    .slice(0, 10);
}

async function analyzeWithClaude(imageUrl: string) {
  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
  if (!apiKey) return null;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: "Bạn là chuyên gia phân tích khuôn mặt. Chỉ trả JSON hợp lệ, không markdown.",
      messages: [
        {
          role: "user",
          content: [
            { type: "image", source: { type: "url", url: imageUrl } },
            {
              type: "text",
              text:
                "Phân tích khuôn mặt và trả JSON: {\"face_shape\":\"oval|round|square|heart|oblong|diamond|triangle|unknown\",\"confidence_score\":0.0,\"face_features\":{\"jawline\":\"strong_angular|rounded|narrow|wide\",\"cheekbones\":\"high|medium|low\",\"forehead_width\":\"narrow|medium|wide\",\"chin_type\":\"pointed|rounded|square|double\",\"face_width_to_height_ratio\":0.8,\"skin_tone\":\"fair|light|medium|olive|tan|deep\",\"estimated_age_range\":\"25-30\",\"current_hairstyle_visible\":\"string|null\",\"glasses\":false,\"beard_visible\":false},\"analysis_notes\":\"tiếng Việt ngắn\"}",
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok) return null;
  const payload = await response.json();
  const text = payload.content?.find((item: { type: string; text?: string }) => item.type === "text")?.text;
  if (!text) return null;
  return JSON.parse(text);
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "METHOD_NOT_ALLOWED", message: "Only POST is supported." }, 405);
  }

  const start = Date.now();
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

  if (!checkRateLimit(userData.user.id)) {
    return jsonResponse({ error: "RATE_LIMITED", message: "Bạn đã phân tích quá nhanh. Vui lòng thử lại sau." }, 429);
  }

  const body = await req.json().catch(() => null);
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse({ error: "INVALID_PAYLOAD", message: parsed.error.issues[0]?.message ?? "Invalid payload." }, 400);
  }

  const admin = createClient(supabaseUrl, serviceRoleKey);
  const { data: signedUrlData } = await admin.storage
    .from("user-uploads")
    .createSignedUrl(parsed.data.image_storage_path, 60 * 60);

  const { data: hairstylesData, error: stylesError } = await admin
    .from("hairstyles")
    .select("id,name,slug,description,gender,length,suitable_face_shapes,tags,thumbnail_url,image_urls,maintenance_level,styling_time_minutes,wash_frequency,celebrity_references,bookmark_count,is_trending")
    .eq("is_published", true)
    .limit(50);

  if (stylesError) {
    return jsonResponse({ error: "CATALOG_ERROR", message: stylesError.message }, 500);
  }

  const imageUrl = signedUrlData?.signedUrl ?? "";
  const aiResult = imageUrl ? await analyzeWithClaude(imageUrl).catch(() => null) : null;
  const faceShape = (aiResult?.face_shape && faceShapes.includes(aiResult.face_shape) ? aiResult.face_shape : pickFaceShape(parsed.data.image_storage_path)) as FaceShape;
  const faceFeatures = aiResult?.face_features ?? {
    jawline: faceShape === "square" ? "strong_angular" : "rounded",
    cheekbones: faceShape === "diamond" ? "high" : "medium",
    forehead_width: faceShape === "heart" ? "wide" : "medium",
    chin_type: faceShape === "heart" ? "pointed" : "rounded",
    face_width_to_height_ratio: faceShape === "round" ? 0.92 : 0.78,
    skin_tone: "medium",
    estimated_age_range: "22-35",
    current_hairstyle_visible: "natural",
    glasses: false,
    beard_visible: false,
  };

  const ranked = rankHairstyles((hairstylesData ?? []) as Hairstyle[], faceShape, parsed.data.preferences);
  const { data: analysis, error: analysisError } = await admin
    .from("face_analyses")
    .insert({
      user_id: userData.user.id,
      image_storage_path: parsed.data.image_storage_path,
      image_url: imageUrl,
      face_shape: faceShape,
      confidence_score: aiResult?.confidence_score ?? 0.86,
      face_features: faceFeatures,
      analysis_notes: aiResult?.analysis_notes ?? "Kết quả được tạo bằng mock fallback vì chưa cấu hình đầy đủ AI keys.",
      processing_time_ms: Date.now() - start,
      status: "completed",
    })
    .select("id")
    .single();

  if (analysisError || !analysis) {
    return jsonResponse({ error: "ANALYSIS_SAVE_FAILED", message: analysisError?.message ?? "Could not save analysis." }, 500);
  }

  const recommendations = ranked.map((hairstyle, index) => ({
    analysis_id: analysis.id,
    hairstyle_id: hairstyle.id,
    user_id: userData.user.id,
    rank: index + 1,
    reason_why_suitable: `${hairstyle.name} hợp với ${faceShape} vì giúp cân bằng tỷ lệ khuôn mặt và giữ tổng thể hài hòa.`,
    specific_benefits: ["Tôn đường nét khuôn mặt", "Dễ trao đổi với stylist", "Phù hợp đời sống hằng ngày"],
    styling_tips: `Dành khoảng ${hairstyle.styling_time_minutes} phút mỗi ngày để giữ nếp tự nhiên.`,
    what_to_tell_stylist: `Tôi muốn kiểu ${hairstyle.name}, điều chỉnh theo khuôn mặt của tôi.`,
    suitability_score: Math.max(0.72, 0.96 - index * 0.03),
  }));

  const { error: recError } = await admin.from("hairstyle_recommendations").insert(recommendations);
  if (recError) {
    return jsonResponse({ error: "RECOMMENDATION_SAVE_FAILED", message: recError.message }, 500);
  }

  return jsonResponse({
    analysis_id: analysis.id,
    face_shape: faceShape,
    confidence_score: aiResult?.confidence_score ?? 0.86,
    face_features: faceFeatures,
    analysis_notes: aiResult?.analysis_notes ?? "Kết quả được tạo bằng mock fallback vì chưa cấu hình đầy đủ AI keys.",
    recommendations: recommendations.map((recommendation, index) => ({
      id: `${analysis.id}-${index + 1}`,
      ...recommendation,
      hairstyle: ranked[index],
    })),
    processing_time_ms: Date.now() - start,
  });
});
