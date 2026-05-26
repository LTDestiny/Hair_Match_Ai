import { faceShapeLabels, faceShapeTips } from "@/utils/constants";
import type { FaceAnalysis } from "@/types/domain";
import { Panel } from "@/components/ui/Panel";
import { useTranslation } from "@/hooks/useTranslation";

interface FaceSummaryProps {
  analysis: FaceAnalysis;
}

export function FaceSummary({ analysis }: FaceSummaryProps) {
  const { t } = useTranslation();

  return (
    <Panel className="grid gap-4 md:grid-cols-[220px_1fr]">
      {analysis.image_url ? (
        <img src={analysis.image_url} alt="Ảnh đã phân tích" className="aspect-square w-full rounded-md object-cover" />
      ) : null}
      <div className="grid content-center gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-clay">{t("resultEyebrow")}</p>
          <h1 className="mt-1 text-3xl font-black">{faceShapeLabels[analysis.face_shape]}</h1>
          <p className="mt-2 text-ink/70">{faceShapeTips[analysis.face_shape]}</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          <Metric label={t("confidence")} value={`${Math.round(analysis.confidence_score * 100)}%`} />
          <Metric label={t("processingTime")} value={`${(analysis.processing_time_ms / 1000).toFixed(1)}s`} />
          <Metric label={t("faceRatio")} value={analysis.face_features.face_width_to_height_ratio.toFixed(2)} />
        </div>
        <p className="text-sm text-ink/65">{analysis.analysis_notes}</p>
      </div>
    </Panel>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-paper p-3">
      <p className="text-xs font-semibold text-ink/55">{label}</p>
      <p className="mt-1 text-lg font-black">{value}</p>
    </div>
  );
}
