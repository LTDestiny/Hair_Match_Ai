import { ArrowRight, Camera, Heart, History, Scissors, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { HairstyleCard } from "@/components/hairstyle/HairstyleCard";
import { expandedDemoHairstyles } from "@/data/hairstyles";
import { useTranslation } from "@/hooks/useTranslation";

export function LandingPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-ink/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2 font-black">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-ink text-paper">
              <Scissors size={20} />
            </span>
            {t("brand")}
          </div>
          <Link to="/auth">
            <Button variant="secondary" size="sm">{t("signIn")}</Button>
          </Link>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 md:grid-cols-[1fr_0.9fr] md:py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-wide text-clay">{t("landingEyebrow")}</p>
            <h1 className="mt-3 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              {t("landingTitle")}
            </h1>
            <p className="mt-5 text-lg leading-8 text-ink/70">
              {t("landingBody")}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link to="/auth">
                <Button size="lg">
                  {t("startAnalyze")} <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/app/upload">
                <Button variant="secondary" size="lg">
                  {t("openDemo")}
                </Button>
              </Link>
            </div>
          </div>
          <div className="grid gap-4">
            <div className="overflow-hidden rounded-lg bg-ink shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1100&q=85"
                alt="Tư vấn kiểu tóc"
                className="aspect-[4/3] w-full object-cover opacity-95"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Feature icon={Camera} label={t("uploadTitle")} />
              <Feature icon={Sparkles} label={t("navAnalyze")} />
              <Feature icon={Heart} label={t("navBookmarks")} />
            </div>
          </div>
        </section>

        <section className="border-y border-ink/10 bg-surface py-10">
          <div className="mx-auto max-w-7xl px-4">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-wide text-mint">{t("catalogDemo")}</p>
                <h2 className="mt-1 text-2xl font-black">{t("featuredStyles")}</h2>
              </div>
              <History className="hidden text-ink/30 sm:block" />
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {expandedDemoHairstyles.slice(0, 3).map((style) => (
                <HairstyleCard key={style.id} hairstyle={style} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function Feature({ icon: Icon, label }: { icon: typeof Camera; label: string }) {
  return (
    <div className="grid min-h-24 place-items-center rounded-lg bg-surface p-3 text-center shadow-soft">
      <Icon size={22} />
      <span className="text-sm font-bold">{label}</span>
    </div>
  );
}
