import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FaceAnalysis } from "@/types/domain";

interface AnalysisState {
  analyses: FaceAnalysis[];
  currentAnalysisId: string | null;
  isAnalyzing: boolean;
  uploadProgress: number;
  error: string | null;
  addAnalysis: (analysis: FaceAnalysis) => void;
  setCurrentAnalysisId: (id: string | null) => void;
  setIsAnalyzing: (isAnalyzing: boolean) => void;
  setUploadProgress: (uploadProgress: number) => void;
  setError: (error: string | null) => void;
  resetTransient: () => void;
}

export const useAnalysisStore = create<AnalysisState>()(
  persist(
    (set) => ({
      analyses: [],
      currentAnalysisId: null,
      isAnalyzing: false,
      uploadProgress: 0,
      error: null,
      addAnalysis: (analysis) =>
        set((state) => ({
          analyses: [analysis, ...state.analyses.filter((item) => item.id !== analysis.id)].slice(0, 25),
          currentAnalysisId: analysis.id,
        })),
      setCurrentAnalysisId: (currentAnalysisId) => set({ currentAnalysisId }),
      setIsAnalyzing: (isAnalyzing) => set({ isAnalyzing }),
      setUploadProgress: (uploadProgress) => set({ uploadProgress }),
      setError: (error) => set({ error }),
      resetTransient: () => set({ isAnalyzing: false, uploadProgress: 0, error: null }),
    }),
    {
      name: "hairmatch-analyses",
      partialize: (state) => ({ analyses: state.analyses, currentAnalysisId: state.currentAnalysisId }),
    },
  ),
);
