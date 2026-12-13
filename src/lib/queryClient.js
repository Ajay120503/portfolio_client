import { QueryClient } from "@tanstack/react-query";
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (count, error) =>
        count < 1 && (!error.response || error.response.status >= 500),
      refetchOnWindowFocus: () =>
        window.location.pathname.startsWith("/admin") ? false : "always",
      refetchInterval: () =>
        window.location.pathname.startsWith("/admin") ? false : 60000,
      staleTime: 30000,
    },
    mutations: { retry: false },
  },
});

// Successful writes refresh every affected view, including totals and previews.
export function refreshPortfolio() {
  void queryClient.invalidateQueries();
  localStorage.setItem("portfolio_data_updated", String(Date.now()));
}
window.addEventListener("storage", (event) => {
  if (event.key === "portfolio_data_updated")
    void queryClient.invalidateQueries();
});
