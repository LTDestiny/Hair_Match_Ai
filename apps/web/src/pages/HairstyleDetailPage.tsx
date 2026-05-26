import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, Clock3, Heart, Scissors, Sparkles } from "lucide-react";
import { BookmarkButton } from "@/components/hairstyle/BookmarkButton";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { useHairstyle } from "@/hooks/useHairstyles";
import { useTranslation } from "@/hooks/useTranslation";

export function HairstyleDetailPage() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const { data: hairstyle, isLoading } = useHairstyle(slug ?? "");

  if (!slug) {
    return <Navigate to="/app/upload" replace />;
  }

  if (isLoading) {
    return <p className="font-semibold">Đang tải kiểu tóc...</p>;
  }

  if (!hairstyle) {
    return (
      <div className="grid gap-4">
        <h1 className="text-2xl font-black">Không tìm thấy kiểu tóc</h1>
        <Link to="/app/upload">
          <Button>Quay lại</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <Link to="/app/upload" className="inline-flex w-fit items-center gap-2 text-sm font-bold text-clay">
        <ArrowLeft size={16} />
        {t("back")}
      </Link>
      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="overflow-hidden rounded-lg bg-surface shadow-soft">
          <img src={hairstyle.thumbnail_url} alt={hairstyle.name} className="aspect-[4/3] w-full object-cover" />
        </div>
        <div className="grid content-start gap-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-clay">{t("detailEyebrow")}</p>
              <h1 className="mt-1 text-3xl font-black">{hairstyle.name}</h1>
            </div>
            <BookmarkButton hairstyleId={hairstyle.id} />
          </div>
          <p className="text-lg leading-8 text-ink/70">{hairstyle.description}</p>
          <div className="grid gap-3 sm:grid-cols-3">
            <Metric icon={Clock3} label={t("styling")} value={`${hairstyle.styling_time_minutes} phút`} />
            <Metric icon={Sparkles} label={t("maintenance")} value={hairstyle.maintenance_level} />
            <Metric icon={Heart} label={t("saved")} value={`${hairstyle.bookmark_count}`} />
          </div>
          <Panel>
            <h2 className="font-black">{t("tellStylist")}</h2>
            <p className="mt-2 text-ink/70">Tôi muốn kiểu {hairstyle.name}, giữ phom tự nhiên, điều chỉnh layer và độ dài theo khuôn mặt của tôi.</p>
          </Panel>
          <div className="flex flex-wrap gap-2">
            {hairstyle.tags.map((tag) => (
              <span key={tag} className="rounded-md bg-surface px-3 py-1 text-sm font-semibold text-ink/65 ring-1 ring-ink/10">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Metric({ icon: Icon, label, value }: { icon: typeof Scissors; label: string; value: string }) {
  return (
    <div className="rounded-lg bg-surface p-4 shadow-soft">
      <Icon size={19} className="text-clay" />
      <p className="mt-2 text-xs font-semibold text-ink/55">{label}</p>
      <p className="font-black">{value}</p>
    </div>
  );
}
