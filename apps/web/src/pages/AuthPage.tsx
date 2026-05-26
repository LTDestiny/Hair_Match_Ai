import { FormEvent, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { Scissors } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Panel } from "@/components/ui/Panel";
import { useTranslation } from "@/hooks/useTranslation";
import { isSupabaseConfigured, supabase } from "@/services/supabase";
import { useAuthStore } from "@/stores/authStore";
import { authEmailSchema } from "@/utils/schemas";

export function AuthPage() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const signInDemo = useAuthStore((state) => state.signInDemo);
  const setUser = useAuthStore((state) => state.setUser);
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/app/upload";
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to={from} replace />;
  }

  const handleDemo = () => {
    signInDemo();
    navigate(from, { replace: true });
  };

  const handleEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    const form = new FormData(event.currentTarget);
    const parsed = authEmailSchema.safeParse({
      email: form.get("email"),
      password: form.get("password"),
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Thông tin đăng nhập chưa hợp lệ.");
      return;
    }

    if (!isSupabaseConfigured) {
      setError("Chưa cấu hình Supabase. Hãy dùng Demo để trải nghiệm MVP trên máy local.");
      return;
    }

    setSubmitting(true);
    const authCall =
      mode === "signin"
        ? supabase.auth.signInWithPassword(parsed.data)
        : supabase.auth.signUp({
            ...parsed.data,
            options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
          });
    const { data, error: authError } = await authCall;
    setSubmitting(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    if (data.user) {
      setUser({
        id: data.user.id,
        email: data.user.email ?? parsed.data.email,
        displayName: data.user.email ?? "HairMatch User",
        isPremium: false,
      });
      navigate(from, { replace: true });
    }
  };

  const handleGoogle = async () => {
    if (!isSupabaseConfigured) {
      setError("Chưa cấu hình Supabase OAuth. Hãy dùng Demo để trải nghiệm MVP.");
      return;
    }
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  };

  return (
    <div className="grid min-h-screen place-items-center bg-paper px-4 py-10">
      <Panel className="w-full max-w-md">
        <div className="mb-6 grid justify-items-center gap-3 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-md bg-ink text-paper">
            <Scissors />
          </span>
          <div>
            <h1 className="text-2xl font-black">{t("signIn")} {t("brand")}</h1>
            <p className="mt-1 text-sm text-ink/65">Dùng demo local hoặc kết nối Supabase Auth khi đã có env.</p>
          </div>
        </div>

        <form onSubmit={handleEmail} className="grid gap-4">
          <Field label="Email" name="email" type="email" placeholder="you@example.com" />
          <Field label="Mật khẩu" name="password" type="password" placeholder="Tối thiểu 6 ký tự" />
          {error ? <p className="rounded-md bg-clay/10 p-3 text-sm font-semibold text-clay">{error}</p> : null}
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Đang xử lý..." : mode === "signin" ? "Đăng nhập bằng email" : "Tạo tài khoản"}
          </Button>
        </form>

        <div className="mt-4 grid gap-3">
          <Button variant="secondary" onClick={handleGoogle}>Đăng nhập Google</Button>
          <Button variant="ghost" onClick={handleDemo}>{t("demoMode")}</Button>
          <button className="focus-ring rounded-md py-2 text-sm font-semibold text-clay" onClick={() => setMode(mode === "signin" ? "signup" : "signin")}>
            {mode === "signin" ? "Chưa có tài khoản? Tạo mới" : "Đã có tài khoản? Đăng nhập"}
          </button>
        </div>
      </Panel>
    </div>
  );
}
