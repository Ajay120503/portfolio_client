import { beforeEach, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import About from "../pages/public/About";
const state = vi.hoisted(() => ({ about: {}, profile: {}, retry: vi.fn() }));
vi.mock("../hooks/usePortfolioData", () => ({
  useAbout: () => state.about,
  useProfile: () => ({ data: state.profile }),
  useSettings: () => ({ data: { siteTitle: "Creative Portfolio" } }),
}));
vi.mock("../components/layout/Navbar", () => ({
  default: () => <nav aria-label="Main navigation">Navigation</nav>,
}));
vi.mock("../components/layout/Footer", () => ({
  default: () => <footer>Footer</footer>,
}));
vi.mock("../components/ui/PortfolioTilt", () => ({
  default: ({ src, alt }) => <img src={src} alt={alt} />,
}));
vi.mock("../components/ui/SectionReveal", () => ({
  default: ({ children }) => <div>{children}</div>,
}));
const page = () => (
  <MemoryRouter
    future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
  >
    <About />
  </MemoryRouter>
);
beforeEach(() => {
  state.about = {
    isPending: false,
    isError: false,
    refetch: state.retry,
    data: {
      heading: "A designer, at heart.",
      subheading: "Curiosity shapes the work.",
      bio: "<p>I make <strong>thoughtful</strong> digital experiences.</p>",
      profileImage: { url: "/about-portrait.jpg" },
      personalDetails: [
        { key: "Email", value: "designer@example.com" },
        { key: "Location", value: "Pune, India" },
        { key: "Phone", value: "+91 90000 00000" },
        { key: "Website", value: "https://example.com" },
      ],
      highlights: [
        { label: "Projects", value: "12+" },
        { label: "Open collaborations", value: "0" },
      ],
      funFacts: [
        "I collect interesting typefaces.",
        "A walk often solves a design problem.",
      ],
    },
  };
  state.profile = {
    fullName: "Rohit Gaware",
    tagline: "Designer & creator",
    isAvailableForWork: false,
    resumeUrl: "/resume.pdf",
  };
});
it("renders the saved identity, formatted story, details, and highlights in the new spread", () => {
  const { container } = render(page());
  expect(
    screen.getByRole("heading", { level: 1, name: "A designer, at heart." }),
  ).toBeTruthy();
  expect(
    screen.getByRole("img", { name: "Rohit Gaware" }).getAttribute("src"),
  ).toBe("/about-portrait.jpg");
  expect(container.querySelector(".about-story-body strong").textContent).toBe(
    "thoughtful",
  );
  expect(screen.getByText("Pune, India")).toBeTruthy();
  expect(screen.getByText("12+")).toBeTruthy();
  expect(screen.getByText("0")).toBeTruthy();
});
it("makes real contact details and the stored résumé actionable", () => {
  render(page());
  expect(
    screen
      .getByRole("link", { name: "designer@example.com" })
      .getAttribute("href"),
  ).toBe("mailto:designer@example.com");
  expect(
    screen.getByRole("link", { name: "+91 90000 00000" }).getAttribute("href"),
  ).toBe("tel:+919000000000");
  expect(
    screen
      .getByRole("link", { name: "https://example.com" })
      .getAttribute("href"),
  ).toBe("https://example.com");
  expect(
    screen.getByRole("link", { name: "View résumé" }).getAttribute("href"),
  ).toBe("/resume.pdf");
});
it("lets visitors explore all personal notes without autoplay", () => {
  render(page());
  expect(screen.getByText("I collect interesting typefaces.")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Next personal note" }));
  expect(
    screen.getByText("A walk often solves a design problem."),
  ).toBeTruthy();
  expect(screen.queryByText("I collect interesting typefaces.")).toBeNull();
  fireEvent.click(
    screen.getByRole("button", { name: "Previous personal note" }),
  );
  expect(screen.getByText("I collect interesting typefaces.")).toBeTruthy();
});
it("does not show empty details, highlights, notes, or a résumé button", () => {
  state.about.data.personalDetails = [];
  state.about.data.highlights = [];
  state.about.data.funFacts = [];
  state.profile.resumeUrl = "";
  const { container } = render(page());
  expect(container.querySelector("#about-details")).toBeNull();
  expect(container.querySelector(".about-proof")).toBeNull();
  expect(container.querySelector("#about-notes")).toBeNull();
  expect(screen.queryByRole("link", { name: "View résumé" })).toBeNull();
  expect(screen.queryByRole("link", { name: /At a glance/ })).toBeNull();
});
it("shows availability only when enabled in the actual profile", () => {
  const { rerender } = render(page());
  expect(screen.queryByText("Open to creative collaborations")).toBeNull();
  state.profile = {
    ...state.profile,
    isAvailableForWork: true,
    availabilityText: "Open for design collaborations",
  };
  rerender(page());
  expect(screen.getByText("Open for design collaborations")).toBeTruthy();
});
it("retains navigation and loading feedback while the story is being fetched", () => {
  state.about = { isPending: true };
  render(page());
  expect(
    screen.getByRole("status", { name: "Loading about page" }),
  ).toBeTruthy();
  expect(
    screen.getByRole("navigation", { name: "Main navigation" }),
  ).toBeTruthy();
  expect(screen.queryByText("This chapter is being written.")).toBeNull();
});
it("offers a retry for unavailable data instead of inventing profile content", () => {
  state.about = { isPending: false, isError: true, refetch: state.retry };
  state.profile = {};
  render(page());
  expect(
    screen.getByRole("heading", { name: "A little trouble connecting." }),
  ).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Try again" }));
  expect(state.retry).toHaveBeenCalledOnce();
  expect(screen.queryByRole("link", { name: "View résumé" })).toBeNull();
});
it("preserves cached content when a background refresh fails", () => {
  state.about.isError = true;
  render(page());
  expect(
    screen.getByRole("heading", { name: "Curiosity shapes the work." }),
  ).toBeTruthy();
  expect(screen.queryByText("A little trouble connecting.")).toBeNull();
});
it("ignores blank optional records without dropping valid zero values", () => {
  state.about.data.personalDetails.push({ key: " ", value: " " });
  state.about.data.highlights.push({ label: "", value: "" });
  state.about.data.funFacts.push(" ");
  render(page());
  expect(screen.getByText("0")).toBeTruthy();
  expect(
    screen.getByRole("navigation", { name: "About page chapters" }),
  ).toBeTruthy();
});
