import { paths } from "@/app/router/paths";
import { AppLayout } from "@/components/layout/AppLayout";
import { RequireRole } from "@/features/auth/RequireRole";
import { DriverWorkspacePageSkeleton } from "@/features/driver/components/DriverWorkspaceSkeleton";
import { Box, CircularProgress } from "@mui/material";
import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router";

const LoginPage = lazy(() => import("@/pages/LoginPage"));
const WorkspacePage = lazy(() => import("@/pages/WorkspacePage"));
const AdminPage = lazy(() => import("@/pages/AdminPage"));

function PageLoadingFallback() {
  return (
    <Box sx={{ display: "grid", minHeight: "50vh", placeItems: "center" }}>
      <CircularProgress aria-label="Loading page" size={28} />
    </Box>
  );
}

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: paths.login,
        element: (
          <Suspense fallback={<PageLoadingFallback />}>
            <LoginPage />
          </Suspense>
        ),
      },
      {
        path: paths.workspace,
        element: (
          <RequireRole role="user">
            <Suspense fallback={<DriverWorkspacePageSkeleton />}>
              <WorkspacePage />
            </Suspense>
          </RequireRole>
        ),
      },
      {
        path: paths.admin,
        element: (
          <RequireRole role="admin">
            <Suspense fallback={<PageLoadingFallback />}>
              <AdminPage />
            </Suspense>
          </RequireRole>
        ),
      },
      { path: "/", element: <Navigate replace to={paths.login} /> },
      { path: "*", element: <Navigate replace to={paths.login} /> },
    ],
  },
]);
