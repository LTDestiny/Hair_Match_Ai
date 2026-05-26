import { translate, type MessageKey } from "@hairmatch/shared";
import { usePreferencesStore } from "@/stores/preferencesStore";

export function useTranslation() {
  const language = usePreferencesStore((state) => state.language);
  return {
    language,
    t: (key: MessageKey) => translate(language, key),
  };
}
