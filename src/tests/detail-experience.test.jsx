import { expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ReadingContent, SharePage } from "../components/ui/DetailExperience";
import ProjectDetail from "../pages/public/ProjectDetail";
import BlogPost from "../pages/public/BlogPost";
const state = vi.hoisted(() => ({ project: {}, blog: {} }));
vi.mock("../hooks/usePortfolioData", () => ({
  useProjectBySlug: () => state.project,
  useBlogBySlug: () => state.blog,
  useSettings: () => ({ data: {} }),
}));
vi.mock("../components/layout/Navbar", () => ({
  default: () => <nav>Navigation</nav>,
}));
vi.mock("../components/layout/Footer", () => ({
  default: () => <footer>Footer</footer>,
}));
vi.mock("../components/ui/SectionReveal", () => ({
  default: ({ children }) => <div>{children}</div>,
}));
const page = (children) => (
  <MemoryRouter
    future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
  >
    {children}
  </MemoryRouter>
);
it("builds real heading anchors for formatted content and sanitizes unsafe HTML", async () => {
  const { container, rerender } = render(
    <ReadingContent
      content={
        '<h2>The challenge</h2><p>Hello</p><h3>The approach</h3><img src="x" onerror="alert(1)"><script>alert(1)</script>'
      }
    />,
  );
  const link = await screen.findByRole("link", { name: "01 The challenge" });
  expect(link.hash).toBe(
    `#${screen.getByRole("heading", { name: "The challenge" }).id}`,
  );
  expect(container.querySelector("script")).toBeNull();
  expect(container.querySelector("[onerror]")).toBeNull();
  rerender(<ReadingContent content={"## New chapter\n\nA new idea."} />);
  await screen.findByRole("link", { name: "01 New chapter" });
  expect(screen.queryByRole("link", { name: "01 The challenge" })).toBeNull();
});
it("copies a shareable address and announces the result", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });
  render(<SharePage title="An article" />);
  fireEvent.click(screen.getByRole("button", { name: "Share this page" }));
  await screen.findByText("Link copied.");
  expect(writeText).toHaveBeenCalledWith(window.location.href);
});
it("shows the project case study link and omits unavailable project sections", () => {
  state.project = {
    data: {
      title: "A useful product",
      description: "A thoughtful interface",
      caseStudyUrl: "https://example.com/case",
      technologies: ["React"],
      views: 0,
    },
  };
  render(page(<ProjectDetail />));
  expect(
    screen
      .getAllByRole("link", { name: /Read case study/ })
      .every((link) => link.href === "https://example.com/case"),
  ).toBe(true);
  expect(
    screen.queryByRole("navigation", { name: "Project sections" }),
  ).toBeNull();
  expect(screen.queryByText("A closer look.")).toBeNull();
  expect(screen.getByText("React")).toBeTruthy();
});
it("offers retry for connection failures and distinguishes missing articles", async () => {
  const refetch = vi.fn();
  state.blog = { isError: true, error: { response: { status: 503 } }, refetch };
  const { rerender } = render(page(<BlogPost />));
  fireEvent.click(screen.getByRole("button", { name: "Try again" }));
  expect(refetch).toHaveBeenCalledOnce();
  state.blog = { isError: true, error: { response: { status: 404 } }, refetch };
  rerender(page(<BlogPost />));
  await waitFor(() =>
    expect(screen.queryByRole("button", { name: "Try again" })).toBeNull(),
  );
  expect(
    screen.getByRole("heading", { level: 1, name: "This page isn’t here." }),
  ).toBeTruthy();
});
