import { ArrowRight, Clock3, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { BookmarkButton } from "@/components/hairstyle/BookmarkButton";
import { Panel } from "@/components/ui/Panel";
import { useTranslation } from "@/hooks/useTranslation";
import type { Hairstyle } from "@/types/domain";

interface HairstyleCardProps {
  hairstyle: Hairstyle;
  rank?: number;
  reason?: string;
  score?: number;
}

export function HairstyleCard({ hairstyle, rank, reason, score }: HairstyleCardProps) {
  const { t } = useTranslation();

  return (
    <Link to={`/app/hairstyle/${hairstyle.slug}`} className="group block">
      <Panel className="h-full overflow-hidden p-0 transition group-hover:-translate-y-0.5 group-hover:shadow-soft">
        <div className="relative">
          <img src={hairstyle.thumbnail_url} alt={hairstyle.name} className="aspect-[4/3] w-full object-cover" />
          <div className="absolute left-3 top-3 flex gap-2">
            {rank ? <span className="rounded-md bg-ink px-2 py-1 text-xs font-bold text-paper">#{rank}</span> : null}
            {hairstyle.is_trending ? <span className="rounded-md bg-saffron px-2 py-1 text-xs font-bold text-ink">{t("trending")}</span> : null}
          </div>
          <div className="absolute right-3 top-3">
            <BookmarkButton hairstyleId={hairstyle.id} />
          </div>
        </div>
        <div className="grid gap-3 p-4">
          <div>
            <h3 className="text-lg font-bold">{hairstyle.name}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-ink/65">{reason ?? hairstyle.description}</p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-ink/65">
            <span className="inline-flex items-center gap-1 rounded-md bg-ink/5 px-2 py-1">
              <Clock3 size={13} />
              {hairstyle.styling_time_minutes} phút
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-ink/5 px-2 py-1">
              <Sparkles size={13} />
              {score ? `${Math.round(score * 100)}% hợp` : hairstyle.maintenance_level}
            </span>
          </div>
          <div className="flex items-center gap-1 text-sm font-bold text-clay">
            {t("viewDetail")} <ArrowRight size={16} />
          </div>
        </div>
      </Panel>
    </Link>
  );
}
