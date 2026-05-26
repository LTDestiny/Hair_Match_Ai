import { HairstyleCard } from "@/components/hairstyle/HairstyleCard";
import { Panel } from "@/components/ui/Panel";
import { useHairstyles } from "@/hooks/useHairstyles";
import { useTranslation } from "@/hooks/useTranslation";
import { useBookmarkStore } from "@/stores/bookmarkStore";

export function BookmarksPage() {
  const { t } = useTranslation();
  const ids = useBookmarkStore((state) => state.hairstyleIds);
  const { data: hairstyles = [] } = useHairstyles();
  const bookmarked = hairstyles.filter((style) => ids.includes(style.id));

  return (
    <div className="grid gap-5">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-clay">{t("navBookmarks")}</p>
        <h1 className="text-3xl font-black">{t("savedStyles")}</h1>
      </div>
      {bookmarked.length === 0 ? (
        <Panel>
          <h2 className="font-black">{t("emptyBookmarks")}</h2>
          <p className="mt-2 text-ink/70">{t("emptyBookmarksBody")}</p>
        </Panel>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {bookmarked.map((style) => (
            <HairstyleCard key={style.id} hairstyle={style} />
          ))}
        </div>
      )}
    </div>
  );
}
