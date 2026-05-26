import { expandedDemoHairstyles } from "@/data/hairstyles";
import type { AnalyzeFaceResponse, FaceAnalysis, FaceShape, Hairstyle, HairstyleRecommendation, UserPreferences } from "@/types/domain";

const shapes: FaceShape[] = ["oval", "round", "square", "heart", "oblong", "diamond", "triangle"];

export function pickDeterministicFaceShape(seed: string): FaceShape {
  const total = seed.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return shapes[total % shapes.length];
}

export function rankHairstyles(faceShape: FaceShape, preferences: UserPreferences, catalog: Hairstyle[] = expandedDemoHairstyles): Hairstyle[] {
  return [...catalog]
    .filter((style) => preferences.preferred_style_gender === "both" || style.gender === preferences.preferred_style_gender || style.gender === "unisex")
    .filter((style) => preferences.preferred_lengths.length === 0 || preferences.preferred_lengths.includes(style.length))
    .filter((style) => !style.tags.some((tag) => preferences.avoided_tags.includes(tag)))
    .sort((a, b) => {
      const aShape = a.suitable_face_shapes.includes(faceShape) ? 2 : 0;
      const bShape = b.suitable_face_shapes.includes(faceShape) ? 2 : 0;
      const aTrending = a.is_trending ? 1 : 0;
      const bTrending = b.is_trending ? 1 : 0;
      return bShape + bTrending + b.bookmark_count / 1000 - (aShape + aTrending + a.bookmark_count / 1000);
    });
}

export function createMockAnalyzeResponse(fileName: string, preferences: UserPreferences, userId = "demo-user"): AnalyzeFaceResponse {
  const faceShape = pickDeterministicFaceShape(fileName);
  const analysisId = `analysis-${Date.now()}`;
  const ranked = rankHairstyles(faceShape, preferences).slice(0, 10);
  const recommendations: HairstyleRecommendation[] = ranked.map((hairstyle, index) => ({
    id: `rec-${analysisId}-${index + 1}`,
    analysis_id: analysisId,
    hairstyle_id: hairstyle.id,
    user_id: userId,
    rank: index + 1,
    reason_why_suitable: `${hairstyle.name} hợp với ${faceShape} vì tạo tỷ lệ cân bằng và làm nổi bật đường nét tự nhiên. Kiểu này cũng phù hợp mức chăm sóc ${hairstyle.maintenance_level}.`,
    specific_benefits: [
      "Tôn đường nét khuôn mặt",
      "Dễ trao đổi với stylist",
      "Phù hợp nhiều bối cảnh hằng ngày",
    ],
    styling_tips: `Dành khoảng ${hairstyle.styling_time_minutes} phút mỗi ngày, dùng sản phẩm giữ nếp nhẹ để tóc tự nhiên hơn.`,
    what_to_tell_stylist: `Tôi muốn kiểu ${hairstyle.name}, giữ phom tự nhiên và điều chỉnh theo khuôn mặt của tôi.`,
    suitability_score: Math.max(0.72, 0.96 - index * 0.03),
    hairstyle,
  }));

  return {
    analysis_id: analysisId,
    face_shape: faceShape,
    confidence_score: 0.87,
    face_features: {
      jawline: faceShape === "square" ? "strong_angular" : "rounded",
      cheekbones: faceShape === "diamond" ? "high" : "medium",
      forehead_width: faceShape === "heart" ? "wide" : "medium",
      chin_type: faceShape === "heart" || faceShape === "diamond" ? "pointed" : "rounded",
      face_width_to_height_ratio: faceShape === "round" ? 0.92 : 0.78,
      skin_tone: "medium",
      estimated_age_range: "22-35",
      current_hairstyle_visible: "natural",
      glasses: false,
      beard_visible: false,
    },
    analysis_notes: "Ảnh demo được phân tích bằng mock fallback để bạn kiểm thử luồng sản phẩm khi chưa cấu hình API keys.",
    recommendations,
    processing_time_ms: 1450,
  };
}

export function responseToAnalysis(response: AnalyzeFaceResponse, imageUrl: string, userId = "demo-user"): FaceAnalysis {
  return {
    id: response.analysis_id,
    user_id: userId,
    image_storage_path: `demo/${response.analysis_id}.jpg`,
    image_url: imageUrl,
    face_shape: response.face_shape,
    confidence_score: response.confidence_score,
    face_features: response.face_features,
    analysis_notes: response.analysis_notes,
    processing_time_ms: response.processing_time_ms,
    status: "completed",
    created_at: new Date().toISOString(),
    recommendations: response.recommendations,
  };
}
