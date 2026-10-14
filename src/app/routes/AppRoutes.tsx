import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import { PageLoader } from "../../shared/ui";
import { AppLayout } from "../layout";

const HomePage = lazy(() => import("../../pages/home").then(({ HomePage }) => ({ default: HomePage })));
const ArticlePage = lazy(() => import("../../pages/article").then(({ ArticlePage }) => ({ default: ArticlePage })));
const ProfilePage = lazy(() => import("../../pages/profile").then(({ ProfilePage }) => ({ default: ProfilePage })));
const LoginPage = lazy(() => import("../../pages/login").then(({ LoginPage }) => ({ default: LoginPage })));
const LogoutPage = lazy(() => import("../../pages/logout").then(({ LogoutPage }) => ({ default: LogoutPage })));
const NotFoundPage = lazy(() =>
  import("../../pages/not-found").then(({ NotFoundPage }) => ({ default: NotFoundPage }))
);

export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader label="Loading page" />}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/articles/:slug" element={<ArticlePage />} />
          <Route path="/profile/:username" element={<ProfilePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/logout" element={<LogoutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
