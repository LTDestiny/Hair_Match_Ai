import { Link, Navigate, useParams } from "react-router-dom";
import { FaceSummary } from "@/components/analysis/FaceSummary";
import { HairstyleCard } from "@/components/hairstyle/HairstyleCard";
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/hooks/useTranslation";
import { useAnalysisStore } from "@/stores/analysisStore";

export function ResultsPage() {
  const { t } = useTranslation();
  const { analysisId } = useParams();
  const analysis = useAnalysisStore((state) => state.analyses.find((item) => item.id === analysisId));

  if (!analysisId) {
    return <Navigate to="/app/upload" replace />;
  }

  if (!analysis) {
    return (
      <div className="grid gap-4">
        <h1 className="text-2xl font-black">{t("notFoundResult")}</h1>
        <p className="text-ink/70">{t("notFoundResultBody")}</p>
        <Link to="/app/upload">
          <Button>{t("analyzeAction")}</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <FaceSummary analysis={analysis} />
      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-mint">{t("topSuggestions")}</p>
            <h2 className="text-2xl font-black">{t("recommendations")}</h2>
          </div>
          <Link to="/app/upload">
            <Button variant="secondary" size="sm">{t("newPhoto")}</Button>
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {analysis.recommendations.map((recommendation) => (
            <HairstyleCard
              key={recommendation.id}
              hairstyle={recommendation.hairstyle}
              rank={recommendation.rank}
              reason={recommendation.reason_why_suitable}
              score={recommendation.suitability_score}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
