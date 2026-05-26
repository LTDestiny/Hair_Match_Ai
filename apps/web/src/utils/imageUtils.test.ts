import { describe, expect, it } from "vitest";
import { validateImageFile } from "@/utils/imageUtils";

describe("validateImageFile", () => {
  it("accepts supported images under 10MB", () => {
    const file = new File(["x"], "face.jpg", { type: "image/jpeg" });
    expect(validateImageFile(file)).toEqual({ ok: true });
  });

  it("rejects unsupported image types", () => {
    const file = new File(["x"], "face.gif", { type: "image/gif" });
    expect(validateImageFile(file).ok).toBe(false);
  });
});
