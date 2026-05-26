import { describe, expect, it } from "vitest";
import { analyzeRequestSchema, authEmailSchema } from "@/utils/schemas";

describe("schemas", () => {
  it("validates analyze request payload", () => {
    const parsed = analyzeRequestSchema.safeParse({
      image_storage_path: "user/file.jpg",
      preferences: {
        preferred_style_gender: "both",
        preferred_lengths: ["short"],
        avoided_tags: [],
        budget_level: "medium",
      },
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects invalid email auth data", () => {
    const parsed = authEmailSchema.safeParse({ email: "bad", password: "123" });
    expect(parsed.success).toBe(false);
  });
});
