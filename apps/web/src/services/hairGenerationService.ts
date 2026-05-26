import { isSupabaseConfigured, supabase } from "@/services/supabase";
import type { GeneratedBackgroundMode, GeneratedHairstyleResult } from "@/types/domain";
import { getImageDimensions, prepareImageForUpload } from "@/utils/imageUtils";

interface GenerateHairstyleOptions {
  userId: string;
  hairstylePrompt: string;
  backgroundMode: GeneratedBackgroundMode;
  onProgress?: (value: number) => void;
}

export async function validateIdPhoto(file: File) {
  const { width, height } = await getImageDimensions(file);
  const ratio = width / height;
  const isPortrait = height > width;
  const isNearIdPhotoRatio = ratio >= 0.62 && ratio <= 0.9;

  if (!isPortrait || !isNearIdPhotoRatio) {
    throw new Error("Vui lòng chọn ảnh dọc gần tỷ lệ 3x4 hoặc ảnh hình thẻ có mặt người rõ.");
  }
}

export async function generateHairstyleImage(file: File, options: GenerateHairstyleOptions): Promise<GeneratedHairstyleResult> {
  options.onProgress?.(8);
  await validateIdPhoto(file);
  const prepared = await prepareImageForUpload(file);
  const sourceImageUrl = URL.createObjectURL(prepared);
  options.onProgress?.(28);

  if (!isSupabaseConfigured) {
    await new Promise((resolve) => window.setTimeout(resolve, 1200));
    options.onProgress?.(100);
    return {
      id: `mock-hair-${Date.now()}`,
      sourceImageUrl,
      generatedImageUrl: sourceImageUrl,
      hairstylePrompt: options.hairstylePrompt,
      backgroundMode: options.backgroundMode,
      isMock: true,
      createdAt: new Date().toISOString(),
    };
  }

  const storagePath = `${options.userId}/hair-studio/${Date.now()}_${crypto.randomUUID()}.jpg`;
  const upload = await supabase.storage.from("user-uploads").upload(storagePath, prepared, {
    contentType: "image/jpeg",
    upsert: false,
  });

  if (upload.error) {
    throw new Error(upload.error.message);
  }

  options.onProgress?.(55);
  const { data, error } = await supabase.functions.invoke("generate-hairstyle", {
    body: {
      image_storage_path: storagePath,
      hairstyle_prompt: options.hairstylePrompt,
      background_mode: options.backgroundMode,
    },
  });

  if (error) {
    throw new Error(error.message);
  }

  options.onProgress?.(100);
  return {
    id: data.id,
    sourceImageUrl,
    generatedImageUrl: data.generated_image_url,
    hairstylePrompt: options.hairstylePrompt,
    backgroundMode: options.backgroundMode,
    isMock: Boolean(data.is_mock),
    createdAt: data.created_at,
  };
}
