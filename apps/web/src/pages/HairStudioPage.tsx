import { FormEvent, useState } from "react";
import { Download, ImagePlus, Wand2 } from "lucide-react";
import { ImageUploader } from "@/components/upload/ImageUploader";
import { Button } from "@/components/ui/Button";
import { SelectField } from "@/components/ui/Field";
import { Panel } from "@/components/ui/Panel";
import { useTranslation } from "@/hooks/useTranslation";
import { generateHairstyleImage } from "@/services/hairGenerationService";
import { useAuthStore } from "@/stores/authStore";
import type { GeneratedBackgroundMode, GeneratedHairstyleResult } from "@/types/domain";

const stylePresets = [
  "Two block Hàn Quốc tự nhiên, tóc đen, gọn hai bên",
  "Layer nam/nữ mềm tự nhiên, giữ màu tóc đen",
  "Bob ngang cằm thanh lịch, tóc đen tự nhiên",
  "Side part công sở gọn gàng, tóc đen",
  "Pixie textured cá tính, tóc đen tự nhiên",
];

export function HairStudioPage() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const [file, setFile] = useState<File | null>(null);
  const [hairstylePrompt, setHairstylePrompt] = useState(stylePresets[0]);
  const [backgroundMode, setBackgroundMode] = useState<GeneratedBackgroundMode>("keep_original");
  const [progress, setProgress] = useState(0);
  const [isGenerating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GeneratedHairstyleResult | null>(null);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!file || !user) {
      setError(t("idPhotoRequirement"));
      return;
    }

    try {
      setError(null);
      setGenerating(true);
      setProgress(0);
      const generated = await generateHairstyleImage(file, {
        userId: user.id,
        hairstylePrompt,
        backgroundMode,
        onProgress: setProgress,
      });
      setResult(generated);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t("idPhotoRequirement"));
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
      <section>
        <p className="text-sm font-bold uppercase tracking-wide text-clay">{t("studioEyebrow")}</p>
        <h1 className="mt-1 text-3xl font-black">{t("studioTitle")}</h1>
        <p className="mt-2 max-w-2xl text-ink/70">{t("studioBody")}</p>

        <form onSubmit={submit} className="mt-5 grid gap-5">
          <div>
            <h2 className="mb-2 text-lg font-black">{t("studioUploadTitle")}</h2>
            <ImageUploader file={file} onChange={setFile} />
            <p className="mt-2 text-sm text-ink/60">{t("studioUploadHelp")}</p>
          </div>

          <Panel className="grid gap-4">
            <label className="grid gap-2 text-sm font-medium text-ink">
              <span>{t("hairstylePrompt")}</span>
              <textarea
                className="focus-ring min-h-24 rounded-md border border-ink/15 bg-surface px-3 py-2 text-sm text-ink"
                value={hairstylePrompt}
                onChange={(event) => setHairstylePrompt(event.target.value)}
                placeholder={t("hairstylePromptPlaceholder")}
              />
            </label>
            <div className="flex flex-wrap gap-2">
              {stylePresets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className="focus-ring rounded-md bg-paper px-3 py-2 text-left text-xs font-semibold text-ink/75 ring-1 ring-ink/10"
                  onClick={() => setHairstylePrompt(preset)}
                >
                  {preset}
                </button>
              ))}
            </div>
            <SelectField
              label={t("backgroundMode")}
              value={backgroundMode}
              onChange={(event) => setBackgroundMode(event.target.value as GeneratedBackgroundMode)}
            >
              <option value="keep_original">{t("keepBackground")}</option>
              <option value="white">{t("whiteBackground")}</option>
            </SelectField>
          </Panel>

          {error ? <p className="rounded-md bg-clay/10 p-3 text-sm font-semibold text-clay">{error}</p> : null}
          {isGenerating ? (
            <div className="rounded-md bg-surface p-3">
              <div className="h-2 overflow-hidden rounded-full bg-ink/10">
                <div className="h-full bg-clay transition-all" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-2 text-sm font-semibold text-ink/65">
                {t("generatingHairstyle")} {progress}%
              </p>
            </div>
          ) : null}
          <Button size="lg" disabled={isGenerating || !file || hairstylePrompt.trim().length < 6}>
            <Wand2 size={18} />
            {isGenerating ? t("generatingHairstyle") : t("generateHairstyle")}
          </Button>
        </form>
      </section>

      <section className="grid content-start gap-4">
        <Panel>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-md bg-saffron text-ink">
              <ImagePlus />
            </span>
            <div>
              <h2 className="text-xl font-black">{t("generatedResult")}</h2>
              <p className="text-sm text-ink/60">{backgroundMode === "white" ? t("whiteBackground") : t("keepBackground")}</p>
            </div>
          </div>
        </Panel>

        {result ? (
          <Panel className="grid gap-4">
            {result.isMock ? <p className="rounded-md bg-saffron/25 p-3 text-sm font-semibold text-ink">{t("mockGeneratedNotice")}</p> : null}
            <div className="grid gap-4 sm:grid-cols-2">
              <Preview title={t("studioUploadTitle")} src={result.sourceImageUrl} />
              <Preview title={t("generatedResult")} src={result.generatedImageUrl} />
            </div>
            <a href={result.generatedImageUrl} download={`hairmatch-${result.id}.png`}>
              <Button type="button" variant="secondary">
                <Download size={17} />
                {t("downloadResult")}
              </Button>
            </a>
          </Panel>
        ) : (
          <Panel>
            <p className="text-sm text-ink/65">{t("studioUploadHelp")}</p>
          </Panel>
        )}
      </section>
    </div>
  );
}

function Preview({ title, src }: { title: string; src: string }) {
  return (
    <div>
      <p className="mb-2 text-sm font-bold text-ink/70">{title}</p>
      <img src={src} alt={title} className="aspect-[3/4] w-full rounded-md bg-paper object-cover" />
    </div>
  );
}
