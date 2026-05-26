import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Panel } from "@/components/ui/Panel";
import { isSupabaseConfigured, supabase } from "@/services/supabase";
import { useAuthStore } from "@/stores/authStore";

export function AuthCallbackPage() {
  const navigate = useNavigate();
  const setUser = useAuthStore((state) => state.setUser);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      navigate("/auth", { replace: true });
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      const user = data.session?.user;
      if (user) {
        setUser({
          id: user.id,
          email: user.email ?? "",
          displayName: user.user_metadata.full_name ?? user.email ?? "HairMatch User",
          avatarUrl: user.user_metadata.avatar_url,
          isPremium: false,
        });
      }
      navigate("/app/upload", { replace: true });
    });
  }, [navigate, setUser]);

  return (
    <div className="grid min-h-screen place-items-center bg-paper p-4">
      <Panel className="text-center">
        <h1 className="text-xl font-black">Đang hoàn tất đăng nhập...</h1>
      </Panel>
    </div>
  );
}
