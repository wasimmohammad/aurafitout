import { Outlet } from "react-router";
import Footer from "./Footer";
import Header from "./Header";
import ScrollToTop from "../lib/ScrollToTop";

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Header />
      <main className="grow pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;