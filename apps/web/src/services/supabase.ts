import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured =
  Boolean(supabaseUrl && supabaseAnonKey) &&
  !supabaseUrl?.includes("xxxxx") &&
  !supabaseAnonKey?.includes("your_anon_key");

export const supabase = createClient(
  isSupabaseConfigured ? supabaseUrl! : "https://demo.supabase.co",
  isSupabaseConfigured ? supabaseAnonKey! : "demo-anon-key",
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  },
);
