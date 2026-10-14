import { Outlet } from "react-router-dom";

import { Footer } from "../../widgets/footer";
import { Header } from "../../widgets/header";

export function AppLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
