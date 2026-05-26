import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Wand2 } from "lucide-react";
import { ImageUploader } from "@/components/upload/ImageUploader";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { SelectField } from "@/components/ui/Field";
import { analyzeImage } from "@/services/analysisService";
import { useTranslation } from "@/hooks/useTranslation";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useAuthStore } from "@/stores/authStore";
import type { HairLength, PreferredStyleGender, UserPreferences } from "@/types/domain";
import { defaultPreferences } from "@/utils/constants";
import type { MessageKey } from "@hairmatch/shared";

const lengthOptions: Array<{ value: HairLength; labelKey: MessageKey }> = [
  { value: "short", labelKey: "short" },
  { value: "medium", labelKey: "medium" },
  { value: "long", labelKey: "long" },
  { value: "extra_long", labelKey: "extraLong" },
];

export function UploadPage() {
  const { t } = useTranslation();
  const [file, setFile] = useState<File | null>(null);
  const [preferences, setPreferences] = useState<UserPreferences>(defaultPreferences);
  const user = useAuthStore((state) => state.user);
  const isAnalyzing = useAnalysisStore((state) => state.isAnalyzing);
  const uploadProgress = useAnalysisStore((state) => state.uploadProgress);
  const error = useAnalysisStore((state) => state.error);
  const addAnalysis = useAnalysisStore((state) => state.addAnalysis);
  const setAnalyzing = useAnalysisStore((state) => state.setIsAnalyzing);
  const setProgress = useAnalysisStore((state) => state.setUploadProgress);
  const setError = useAnalysisStore((state) => state.setError);
  const navigate = useNavigate();

  const toggleLength = (length: HairLength) => {
    setPreferences((current) => ({
      ...current,
      preferred_lengths: current.preferred_lengths.includes(length)
        ? current.preferred_lengths.filter((item) => item !== length)
        : [...current.preferred_lengths, length],
    }));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!file || !user) {
      setError("Vui lòng chọn ảnh trước khi phân tích.");
      return;
    }

    try {
      setError(null);
      setAnalyzing(true);
      setProgress(0);
      const analysis = await analyzeImage(file, {
        userId: user.id,
        preferences,
        onProgress: setProgress,
      });
      addAnalysis(analysis);
      navigate(`/app/results/${analysis.id}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Không thể phân tích ảnh.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <section>
        <p className="text-sm font-bold uppercase tracking-wide text-clay">{t("uploadEyebrow")}</p>
        <h1 className="mt-1 text-3xl font-black">{t("uploadTitle")}</h1>
        <p className="mt-2 max-w-2xl text-ink/70">{t("uploadBody")}</p>
        <form onSubmit={submit} className="mt-5 grid gap-5">
          <ImageUploader file={file} onChange={setFile} />
          {error ? <p className="rounded-md bg-clay/10 p-3 text-sm font-semibold text-clay">{error}</p> : null}
          {isAnalyzing ? (
            <div className="rounded-md bg-surface p-3">
              <div className="h-2 overflow-hidden rounded-full bg-ink/10">
                <div className="h-full bg-clay transition-all" style={{ width: `${uploadProgress}%` }} />
              </div>
              <p className="mt-2 text-sm font-semibold text-ink/65">Đang xử lý {uploadProgress}%</p>
            </div>
          ) : null}
          <Button size="lg" disabled={isAnalyzing || !file}>
            <Wand2 size={18} />
            {isAnalyzing ? t("analyzing") : t("analyzeAction")}
          </Button>
        </form>
      </section>

      <Panel className="h-fit">
        <h2 className="text-xl font-black">{t("preferences")}</h2>
        <div className="mt-4 grid gap-4">
          <SelectField
            label={t("preferredStyle")}
            value={preferences.preferred_style_gender}
            onChange={(event) =>
              setPreferences((current) => ({ ...current, preferred_style_gender: event.target.value as PreferredStyleGender }))
            }
          >
            <option value="both">{t("all")}</option>
            <option value="female">{t("female")}</option>
            <option value="male">{t("male")}</option>
          </SelectField>
          <SelectField
            label={t("maintenance")}
            value={preferences.budget_level}
            onChange={(event) =>
              setPreferences((current) => ({ ...current, budget_level: event.target.value as UserPreferences["budget_level"] }))
            }
          >
            <option value="low">{t("low")}</option>
            <option value="medium">{t("medium")}</option>
            <option value="high">{t("high")}</option>
          </SelectField>
          <div>
            <p className="mb-2 text-sm font-semibold">{t("preferredLength")}</p>
            <div className="grid grid-cols-2 gap-2">
              {lengthOptions.map((option) => (
                <label key={option.value} className="flex items-center gap-2 rounded-md border border-ink/10 bg-paper p-3 text-sm font-semibold">
                  <input
                    type="checkbox"
                    checked={preferences.preferred_lengths.includes(option.value)}
                    onChange={() => toggleLength(option.value)}
                  />
                  {t(option.labelKey)}
                </label>
              ))}
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}
