import { Panel } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { SelectField } from "@/components/ui/Field";
import { isSupabaseConfigured } from "@/services/supabase";
import { useAuthStore } from "@/stores/authStore";
import { useAnalysisStore } from "@/stores/analysisStore";
import { useBookmarkStore } from "@/stores/bookmarkStore";
import { usePreferencesStore, type ThemeMode } from "@/stores/preferencesStore";
import { useTranslation } from "@/hooks/useTranslation";
import { languageLabels, supportedLanguages, type Language } from "@hairmatch/shared";

export function ProfilePage() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const analyses = useAnalysisStore((state) => state.analyses);
  const bookmarks = useBookmarkStore((state) => state.hairstyleIds);
  const language = usePreferencesStore((state) => state.language);
  const theme = usePreferencesStore((state) => state.theme);
  const setLanguage = usePreferencesStore((state) => state.setLanguage);
  const setTheme = usePreferencesStore((state) => state.setTheme);

  return (
    <div className="grid gap-5">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-clay">{t("account")}</p>
        <h1 className="text-3xl font-black">{t("profile")}</h1>
      </div>
      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <Panel>
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-md bg-ink text-xl font-black text-paper">
              {user?.displayName.slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-xl font-black">{user?.displayName}</h2>
              <p className="truncate text-sm text-ink/65">{user?.email}</p>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Stat label={t("navAnalyze")} value={String(analyses.length)} />
            <Stat label={t("saved")} value={String(bookmarks.length)} />
          </div>
        </Panel>
        <Panel>
          <h2 className="text-xl font-black">{t("mvpStatus")}</h2>
          <div className="mt-4 grid gap-3 text-sm text-ink/70">
            <p>Supabase: {isSupabaseConfigured ? "Đã cấu hình" : "Demo local fallback"}</p>
            <p>AI: Real APIs qua Edge Function khi có secrets; mock fallback cho dev.</p>
            <p>Mobile: responsive web/PWA-ready, native app để phase sau.</p>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <SelectField label={t("language")} value={language} onChange={(event) => setLanguage(event.target.value as Language)}>
              {supportedLanguages.map((item) => (
                <option key={item} value={item}>
                  {languageLabels[item]}
                </option>
              ))}
            </SelectField>
            <SelectField label={t("theme")} value={theme} onChange={(event) => setTheme(event.target.value as ThemeMode)}>
              <option value="system">{t("systemTheme")}</option>
              <option value="light">{t("lightTheme")}</option>
              <option value="dark">{t("darkTheme")}</option>
            </SelectField>
          </div>
          <Button className="mt-5" variant="secondary">{t("updateProfile")}</Button>
        </Panel>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-paper p-3">
      <p className="text-xs font-semibold text-ink/55">{label}</p>
      <p className="text-2xl font-black">{value}</p>
    </div>
  );
}
