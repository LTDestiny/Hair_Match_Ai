import imageCompression from "browser-image-compression";
import { acceptedImageTypes, maxUploadBytes, minImageSide } from "@/utils/constants";

export interface ImageValidationResult {
  ok: boolean;
  message?: string;
}

export function validateImageFile(file: File): ImageValidationResult {
  if (!acceptedImageTypes.includes(file.type)) {
    return { ok: false, message: "Định dạng ảnh không được hỗ trợ. Vui lòng dùng JPEG, PNG, WEBP hoặc HEIC." };
  }

  if (file.size > maxUploadBytes) {
    return { ok: false, message: "Ảnh quá lớn. Vui lòng chọn ảnh dưới 10MB." };
  }

  return { ok: true };
}

export async function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error("Không thể đọc kích thước ảnh."));
      image.src = url;
    });
    return { width: image.naturalWidth, height: image.naturalHeight };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function prepareImageForUpload(file: File): Promise<File> {
  const validation = validateImageFile(file);
  if (!validation.ok) {
    throw new Error(validation.message);
  }

  const dimensions = await getImageDimensions(file);
  if (dimensions.width < minImageSide || dimensions.height < minImageSide) {
    throw new Error("Ảnh quá nhỏ. Vui lòng chọn ảnh tối thiểu 200x200px.");
  }

  const compressed = await imageCompression(file, {
    maxSizeMB: 2,
    maxWidthOrHeight: 1920,
    useWebWorker: true,
    fileType: "image/jpeg",
  });

  return new File([compressed], file.name.replace(/\.[^.]+$/, ".jpg"), { type: "image/jpeg" });
}
