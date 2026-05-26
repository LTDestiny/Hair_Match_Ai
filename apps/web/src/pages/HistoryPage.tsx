import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { faceShapeLabels } from "@/utils/constants";
import { useTranslation } from "@/hooks/useTranslation";
import { useAnalysisStore } from "@/stores/analysisStore";

export function HistoryPage() {
  const { t } = useTranslation();
  const analyses = useAnalysisStore((state) => state.analyses);

  return (
    <div className="grid gap-5">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-clay">{t("navHistory")}</p>
        <h1 className="text-3xl font-black">{t("analysisHistory")}</h1>
      </div>
      {analyses.length === 0 ? (
        <Panel>
          <h2 className="font-black">{t("emptyHistory")}</h2>
          <p className="mt-2 text-ink/70">{t("emptyHistoryBody")}</p>
          <Link to="/app/upload" className="mt-4 inline-block">
            <Button>{t("uploadTitle")}</Button>
          </Link>
        </Panel>
      ) : (
        <div className="grid gap-3">
          {analyses.map((analysis) => (
            <Link key={analysis.id} to={`/app/results/${analysis.id}`}>
              <Panel className="grid gap-3 sm:grid-cols-[96px_1fr_auto] sm:items-center">
                {analysis.image_url ? <img src={analysis.image_url} alt="" className="h-24 w-24 rounded-md object-cover" /> : null}
                <div>
                  <h2 className="font-black">{faceShapeLabels[analysis.face_shape]}</h2>
                  <p className="text-sm text-ink/65">{new Date(analysis.created_at).toLocaleString("vi-VN")}</p>
                </div>
                <span className="text-sm font-bold text-clay">{analysis.recommendations.length} {t("topSuggestions").toLowerCase()}</span>
              </Panel>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
