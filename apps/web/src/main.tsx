import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "react-router-dom";
import { PreferenceSync } from "@/components/common/PreferenceSync";
import { queryClient } from "@/lib/queryClient";
import { router } from "@/router";
import "@/styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <PreferenceSync />
      <RouterProvider router={router} />
    </QueryClientProvider>
  </React.StrictMode>,
);
