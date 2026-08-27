import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { NotFoundPage } from "./NotFoundPage";

const ArticleList = lazy(() => import("./ArticleList").then(({ ArticleList }) => ({ default: ArticleList })));
const Article = lazy(() => import("./Article").then(({ Article }) => ({ default: Article })));
const Profile = lazy(() => import("./Profile").then(({ Profile }) => ({ default: Profile })));
const LoginRegister = lazy(() => import("./LoginRegister").then(({ LoginRegister }) => ({ default: LoginRegister })));
const Logout = lazy(() => import("./Logout").then(({ Logout }) => ({ default: Logout })));

export function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p>Loading page…</p>}>
        <Routes>
          <Route path="/" element={<ArticleList />} />
          <Route path="/articles/:slug" element={<Article />} />
          <Route path="/profile/:username" element={<Profile />} />
          <Route path="/login" element={<LoginRegister />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
