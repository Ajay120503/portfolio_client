import { useEffect } from "react";
import { useSettings } from "../../hooks/usePortfolioData";

const fontStacks = {
  inter: "Inter, ui-sans-serif, system-ui, sans-serif",
  system:
    'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  poppins: "Poppins, Inter, ui-sans-serif, sans-serif",
  manrope: "Manrope, Inter, ui-sans-serif, sans-serif",
  serif: 'Georgia, Cambria, "Times New Roman", Times, serif',
  outfit: '"Outfit", Inter, ui-sans-serif, sans-serif',
  "dm-sans": '"DM Sans", Inter, ui-sans-serif, sans-serif',
  "plus-jakarta": '"Plus Jakarta Sans", Inter, ui-sans-serif, sans-serif',
  "space-grotesk": '"Space Grotesk", Inter, ui-sans-serif, sans-serif',
  sora: '"Sora", Inter, ui-sans-serif, sans-serif',
  nunito: '"Nunito", Inter, ui-sans-serif, sans-serif',
  raleway: '"Raleway", Inter, ui-sans-serif, sans-serif',
  josefin: '"Josefin Sans", Inter, ui-sans-serif, sans-serif',
  mono: '"JetBrains Mono", "Fira Code", ui-monospace, monospace',
};

const ThemeController = () => {
  const { data: settings } = useSettings();
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", "black");
    root.style.setProperty("--color-primary", "#e4ff43");
    root.style.setProperty("--portfolio-font-family", fontStacks[settings?.fontFamily] || fontStacks.inter);
    localStorage.removeItem("portfolio_theme");
    localStorage.removeItem("portfolio_theme_color");
  }, [settings?.fontFamily]);
  return null;
};
export default ThemeController;
