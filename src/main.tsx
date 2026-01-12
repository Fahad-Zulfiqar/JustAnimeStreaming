import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

//router
import { RouterProvider } from "react-router-dom";
import router from "./router/index";

// React Query
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Suspense>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <ReactQueryDevtools />
      </QueryClientProvider>
    </Suspense>
  </StrictMode>
);
