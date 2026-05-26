import { UploadCloud, X } from "lucide-react";
import { useMemo } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  file: File | null;
  onChange: (file: File | null) => void;
}

export function ImageUploader({ file, onChange }: ImageUploaderProps) {
  const preview = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
      "image/heic": [".heic"],
    },
    maxFiles: 1,
    onDrop: (files) => onChange(files[0] ?? null),
  });

  return (
    <Panel className="p-0">
      {preview ? (
        <div className="grid gap-4 p-4">
          <div className="overflow-hidden rounded-md bg-ink/5">
            <img src={preview} alt="Ảnh xem trước" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{file?.name}</p>
              <p className="text-xs text-ink/60">{file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : ""}</p>
            </div>
            <Button variant="secondary" size="sm" onClick={() => onChange(null)} type="button">
              <X size={16} />
              Đổi ảnh
            </Button>
          </div>
        </div>
      ) : (
        <div
          {...getRootProps()}
          className={cn(
            "focus-ring grid min-h-80 cursor-pointer place-items-center rounded-lg border-2 border-dashed border-ink/15 p-6 text-center transition",
            isDragActive && "border-clay bg-clay/5",
          )}
        >
          <input {...getInputProps()} />
          <div className="grid justify-items-center gap-3">
            <span className="grid h-14 w-14 place-items-center rounded-md bg-saffron">
              <UploadCloud size={27} />
            </span>
            <div>
              <p className="font-bold">Kéo thả ảnh khuôn mặt</p>
              <p className="mt-1 max-w-sm text-sm text-ink/65">JPEG, PNG, WEBP hoặc HEIC. Ảnh chính diện, ánh sáng rõ sẽ cho kết quả tốt hơn.</p>
            </div>
          </div>
        </div>
      )}
    </Panel>
  );
}
