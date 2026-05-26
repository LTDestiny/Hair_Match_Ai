import { Heart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useBookmarkStore } from "@/stores/bookmarkStore";

interface BookmarkButtonProps {
  hairstyleId: string;
}

export function BookmarkButton({ hairstyleId }: BookmarkButtonProps) {
  const toggle = useBookmarkStore((state) => state.toggle);
  const isBookmarked = useBookmarkStore((state) => state.isBookmarked(hairstyleId));

  return (
    <Button
      type="button"
      variant={isBookmarked ? "primary" : "secondary"}
      size="icon"
      aria-label={isBookmarked ? "Bỏ lưu kiểu tóc" : "Lưu kiểu tóc"}
      title={isBookmarked ? "Bỏ lưu" : "Lưu"}
      onClick={(event) => {
        event.preventDefault();
        toggle(hairstyleId);
      }}
    >
      <Heart size={18} fill={isBookmarked ? "currentColor" : "none"} />
    </Button>
  );
}
