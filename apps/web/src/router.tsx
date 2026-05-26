import { Navigate, createBrowserRouter } from "react-router-dom";
import type { RouterProviderProps } from "react-router-dom";
import { AppLayout } from "@/components/common/AppLayout";
import { ProtectedRoute } from "@/components/common/ProtectedRoute";
import { AuthCallbackPage } from "@/pages/AuthCallbackPage";
import { AuthPage } from "@/pages/AuthPage";
import { BookmarksPage } from "@/pages/BookmarksPage";
import { HairstyleDetailPage } from "@/pages/HairstyleDetailPage";
import { HistoryPage } from "@/pages/HistoryPage";
import { HairStudioPage } from "@/pages/HairStudioPage";
import { LandingPage } from "@/pages/LandingPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { ResultsPage } from "@/pages/ResultsPage";
import { UploadPage } from "@/pages/UploadPage";

export const router: RouterProviderProps["router"] = createBrowserRouter([
  { path: "/", element: <LandingPage /> },
  { path: "/auth", element: <AuthPage /> },
  { path: "/auth/callback", element: <AuthCallbackPage /> },
  {
    path: "/app",
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { index: true, element: <Navigate to="/app/upload" replace /> },
          { path: "upload", element: <UploadPage /> },
          { path: "studio", element: <HairStudioPage /> },
          { path: "results/:analysisId", element: <ResultsPage /> },
          { path: "hairstyle/:slug", element: <HairstyleDetailPage /> },
          { path: "bookmarks", element: <BookmarksPage /> },
          { path: "history", element: <HistoryPage /> },
          { path: "profile", element: <ProfilePage /> },
        ],
      },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);
