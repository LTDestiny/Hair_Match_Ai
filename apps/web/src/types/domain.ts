export type FaceShape = "oval" | "round" | "square" | "heart" | "oblong" | "diamond" | "triangle" | "unknown";
export type StyleGender = "male" | "female" | "unisex";
export type PreferredStyleGender = "male" | "female" | "both";
export type HairLength = "short" | "medium" | "long" | "extra_long";
export type MaintenanceLevel = "low" | "medium" | "high";

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  isPremium: boolean;
}

export interface UserPreferences {
  preferred_style_gender: PreferredStyleGender;
  preferred_lengths: HairLength[];
  avoided_tags: string[];
  budget_level: MaintenanceLevel;
}

export interface Hairstyle {
  id: string;
  name: string;
  name_en?: string;
  slug: string;
  description: string;
  gender: StyleGender;
  length: HairLength;
  suitable_face_shapes: FaceShape[];
  unsuitable_face_shapes?: FaceShape[];
  tags: string[];
  maintenance_level: MaintenanceLevel;
  styling_time_minutes: number;
  wash_frequency: string;
  thumbnail_url: string;
  image_urls: string[];
  celebrity_references: string[];
  bookmark_count: number;
  is_trending: boolean;
}

export interface FaceFeatures {
  jawline: "strong_angular" | "rounded" | "narrow" | "wide";
  cheekbones: "high" | "medium" | "low";
  forehead_width: "narrow" | "medium" | "wide";
  chin_type: "pointed" | "rounded" | "square" | "double";
  face_width_to_height_ratio: number;
  skin_tone: "fair" | "light" | "medium" | "olive" | "tan" | "deep";
  estimated_age_range: string;
  current_hairstyle_visible: string | null;
  glasses: boolean;
  beard_visible: boolean;
}

export interface HairstyleRecommendation {
  id: string;
  analysis_id: string;
  hairstyle_id: string;
  user_id: string;
  rank: number;
  reason_why_suitable: string;
  specific_benefits: string[];
  styling_tips: string;
  what_to_tell_stylist: string;
  suitability_score: number;
  hairstyle: Hairstyle;
}

export interface FaceAnalysis {
  id: string;
  user_id: string;
  image_storage_path: string;
  image_url?: string;
  face_shape: FaceShape;
  confidence_score: number;
  face_features: FaceFeatures;
  analysis_notes: string;
  processing_time_ms: number;
  status: "pending" | "processing" | "completed" | "failed";
  created_at: string;
  recommendations: HairstyleRecommendation[];
}

export interface AnalyzeFaceResponse {
  analysis_id: string;
  face_shape: FaceShape;
  confidence_score: number;
  face_features: FaceFeatures;
  analysis_notes: string;
  recommendations: HairstyleRecommendation[];
  processing_time_ms: number;
}

export type GeneratedBackgroundMode = "keep_original" | "white";

export interface GeneratedHairstyleResult {
  id: string;
  sourceImageUrl: string;
  generatedImageUrl: string;
  hairstylePrompt: string;
  backgroundMode: GeneratedBackgroundMode;
  isMock: boolean;
  createdAt: string;
}
