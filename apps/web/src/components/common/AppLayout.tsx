import { Camera, Clock3, Heart, ImagePlus, Scissors, UserRound } from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/hooks/useTranslation";
import { isSupabaseConfigured, supabase } from "@/services/supabase";
import { useAuthSession } from "@/hooks/useAuthSession";
import { useAuthStore } from "@/stores/authStore";
import { cn } from "@/lib/utils";
import type { MessageKey } from "@hairmatch/shared";

const items = [
  { to: "/app/upload", labelKey: "navAnalyze", icon: Camera },
  { to: "/app/studio", labelKey: "navStudio", icon: ImagePlus },
  { to: "/app/history", labelKey: "navHistory", icon: Clock3 },
  { to: "/app/bookmarks", labelKey: "navBookmarks", icon: Heart },
  { to: "/app/profile", labelKey: "navProfile", icon: UserRound },
] satisfies Array<{ to: string; labelKey: MessageKey; icon: typeof Camera }>;

export function AppLayout() {
  useAuthSession();
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const signOutLocal = useAuthStore((state) => state.signOutLocal);
  const navigate = useNavigate();

  const signOut = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    signOutLocal();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-paper">
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <NavLink to="/app/upload" className="flex items-center gap-2 font-bold">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-ink text-paper">
              <Scissors size={20} />
            </span>
            <span>{t("brand")}</span>
          </NavLink>
          <div className="hidden items-center gap-2 md:flex">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "focus-ring flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold",
                    isActive ? "bg-ink text-paper" : "text-ink/70 hover:bg-ink/5 hover:text-ink",
                  )
                }
              >
                <item.icon size={17} />
                {t(item.labelKey)}
              </NavLink>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden max-w-40 truncate text-sm text-ink/70 sm:inline">{user?.displayName}</span>
            <Button variant="secondary" size="sm" onClick={signOut}>
              {t("signOut")}
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 pb-24 md:py-8">
        <Outlet />
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-surface md:hidden">
        <div className="grid grid-cols-5">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn("flex flex-col items-center gap-1 px-2 py-3 text-xs font-semibold", isActive ? "text-clay" : "text-ink/60")
              }
            >
              <item.icon size={19} />
              {t(item.labelKey)}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
