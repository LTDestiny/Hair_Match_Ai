import { useEffect } from "react";
import { isSupabaseConfigured, supabase } from "@/services/supabase";
import { useAuthStore } from "@/stores/authStore";

export function useAuthSession() {
  const setUser = useAuthStore((state) => state.setUser);
  const setInitializing = useAuthStore((state) => state.setInitializing);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      return;
    }

    let mounted = true;
    setInitializing(true);
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      const sessionUser = data.session?.user;
      setUser(
        sessionUser
          ? {
              id: sessionUser.id,
              email: sessionUser.email ?? "",
              displayName: sessionUser.user_metadata.full_name ?? sessionUser.email ?? "HairMatch User",
              avatarUrl: sessionUser.user_metadata.avatar_url,
              isPremium: false,
            }
          : null,
      );
      setInitializing(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const sessionUser = session?.user;
      setUser(
        sessionUser
          ? {
              id: sessionUser.id,
              email: sessionUser.email ?? "",
              displayName: sessionUser.user_metadata.full_name ?? sessionUser.email ?? "HairMatch User",
              avatarUrl: sessionUser.user_metadata.avatar_url,
              isPremium: false,
            }
          : null,
      );
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [setInitializing, setUser]);
}
