import { useLayoutEffect } from "react";
import { BrowserRouter, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import AppRouter from "./router/AppRouter";
import { useSettings } from "./hooks/usePortfolioData";
import DataStatus from "./components/ui/DataStatus";
import PortfolioCursor from "./components/ui/PortfolioCursor";
import ThemeController from "./components/ui/ThemeController";

function RouteAppearance() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    document.documentElement.dataset.admin = String(
      pathname.startsWith("/admin"),
    );
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}
function PortfolioRoutes() {
  const { pathname } = useLocation();
  const { data: settings } = useSettings();
  if (!pathname.startsWith("/admin") && settings?.maintenanceMode) {
    return (
      <main className="loading-studio">
        <p className="eyebrow">A little work behind the scenes</p>
        <h1 className="text-3xl font-bold text-center">
          A fresh perspective is on its way.
        </h1>
        <p className="text-base-content/55 text-center">
          The portfolio is being updated. Please check back soon.
        </p>
        <a href="/admin/login" className="text-xs underline">
          Admin sign in
        </a>
      </main>
    );
  }
  return <AppRouter />;
}
export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <RouteAppearance />
        <PortfolioCursor />
        <ThemeController />
        <DataStatus />
        <PortfolioRoutes />
      </MotionConfig>
    </BrowserRouter>
  );
}
