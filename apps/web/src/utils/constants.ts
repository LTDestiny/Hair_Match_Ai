import type { FaceShape, UserPreferences } from "@/types/domain";

export const defaultPreferences: UserPreferences = {
  preferred_style_gender: "both",
  preferred_lengths: [],
  avoided_tags: [],
  budget_level: "medium",
};

export const faceShapeLabels: Record<FaceShape, string> = {
  oval: "Mặt trái xoan",
  round: "Mặt tròn",
  square: "Mặt vuông",
  heart: "Mặt trái tim",
  oblong: "Mặt dài",
  diamond: "Mặt kim cương",
  triangle: "Mặt tam giác",
  unknown: "Chưa xác định",
};

export const faceShapeTips: Record<FaceShape, string> = {
  oval: "Khuôn mặt cân đối, hợp nhiều kiểu tóc. Ưu tiên kiểu làm nổi bật xương gò má.",
  round: "Nên tạo chiều cao và đường dọc để khuôn mặt thanh hơn.",
  square: "Nên dùng layer, sóng nhẹ hoặc mái lệch để làm mềm góc hàm.",
  heart: "Nên cân bằng phần trán và thêm độ đầy quanh cằm.",
  oblong: "Nên thêm volume hai bên và tránh tóc quá thẳng, quá dài.",
  diamond: "Nên làm mềm vùng gò má, thêm điểm nhấn quanh cằm hoặc mái lệch.",
  triangle: "Nên tạo volume phía trên để cân bằng phần hàm.",
  unknown: "Ảnh hiện tại chưa đủ rõ; hãy thử ảnh chính diện, ánh sáng tốt hơn.",
};

export const acceptedImageTypes = ["image/jpeg", "image/png", "image/webp", "image/heic"];
export const maxUploadBytes = 10 * 1024 * 1024;
export const minImageSide = 200;
