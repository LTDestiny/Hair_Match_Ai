import { describe, expect, it } from "vitest";
import { expandedDemoHairstyles } from "@/data/hairstyles";
import { createMockAnalyzeResponse, rankHairstyles } from "@/services/mockAnalysis";
import { defaultPreferences } from "@/utils/constants";

describe("mock analysis", () => {
  it("ranks matching face shapes first", () => {
    const ranked = rankHairstyles("round", defaultPreferences, expandedDemoHairstyles);
    expect(ranked[0]?.suitable_face_shapes).toContain("round");
  });

  it("creates a complete response with 10 recommendations", () => {
    const response = createMockAnalyzeResponse("portrait.jpg", defaultPreferences);
    expect(response.recommendations).toHaveLength(10);
    expect(response.recommendations[0]?.hairstyle).toBeDefined();
  });
});
