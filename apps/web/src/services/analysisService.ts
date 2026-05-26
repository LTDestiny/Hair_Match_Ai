import { createMockAnalyzeResponse, responseToAnalysis } from "@/services/mockAnalysis";
import { isSupabaseConfigured, supabase } from "@/services/supabase";
import type { FaceAnalysis, UserPreferences } from "@/types/domain";
import { prepareImageForUpload } from "@/utils/imageUtils";

interface AnalyzeOptions {
  userId: string;
  preferences: UserPreferences;
  onProgress?: (value: number) => void;
}

export async function analyzeImage(file: File, options: AnalyzeOptions): Promise<FaceAnalysis> {
  options.onProgress?.(10);
  const prepared = await prepareImageForUpload(file);
  options.onProgress?.(28);
  const localPreview = URL.createObjectURL(prepared);

  if (!isSupabaseConfigured) {
    await new Promise((resolve) => window.setTimeout(resolve, 850));
    options.onProgress?.(72);
    const response = createMockAnalyzeResponse(prepared.name, options.preferences, options.userId);
    options.onProgress?.(100);
    return responseToAnalysis(response, localPreview, options.userId);
  }

  const storagePath = `${options.userId}/${Date.now()}_${crypto.randomUUID()}.jpg`;
  const upload = await supabase.storage.from("user-uploads").upload(storagePath, prepared, {
    contentType: "image/jpeg",
    upsert: false,
  });
  if (upload.error) {
    throw new Error(upload.error.message);
  }

  options.onProgress?.(55);
  const { data, error } = await supabase.functions.invoke("analyze-face", {
    body: {
      image_storage_path: storagePath,
      preferences: options.preferences,
    },
  });

  if (error) {
    throw new Error(error.message);
  }

  options.onProgress?.(100);
  return responseToAnalysis(data, localPreview, options.userId);
}
