import { z } from "zod";

export const preferencesSchema = z.object({
  preferred_style_gender: z.enum(["male", "female", "both"]).default("both"),
  preferred_lengths: z.array(z.enum(["short", "medium", "long", "extra_long"])).default([]),
  avoided_tags: z.array(z.string().min(1)).default([]),
  budget_level: z.enum(["low", "medium", "high"]).default("medium"),
});

export const analyzeRequestSchema = z.object({
  image_storage_path: z.string().min(1),
  preferences: preferencesSchema,
});

export const authEmailSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu cần ít nhất 6 ký tự"),
});
