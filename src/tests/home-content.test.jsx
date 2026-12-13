import { beforeEach, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "../pages/public/Home";
import { ExperienceSection } from "../pages/public/Experience";
import { TestimonialsSection } from "../pages/public/TestimonialsSection";
import { EducationSection } from "../pages/public/Education";

const state = vi.hoisted(() => ({
  profile: {},
  projects: {},
  skills: {},
  experience: {},
  testimonials: {},
  services: {},
  education: {},
}));
vi.mock("../hooks/usePortfolioData", () => ({
  useProfile: () => state.profile,
  useSettings: () => ({ data: { siteTitle: "Test portfolio" } }),
  useProjects: () => state.projects,
  useSkills: () => state.skills,
  useExperience: () => state.experience,
  useTestimonials: () => state.testimonials,
  useServices: () => state.services,
  useEducation: () => state.education,
}));
vi.mock("../components/layout/Navbar", () => ({
  default: () => <nav>Navigation</nav>,
}));
vi.mock("../components/layout/Footer", () => ({
  default: () => <footer>Footer</footer>,
}));
vi.mock("../components/ui/SectionReveal", () => ({
  default: ({ children, className }) => (
    <div className={className}>{children}</div>
  ),
}));
vi.mock("../components/ui/PortfolioTilt", () => ({
  default: ({ src, alt }) => <img src={src} alt={alt} />,
}));
vi.mock("../components/ui/ProjectCarousel", () => ({
  default: ({ projects }) => (
    <div aria-label="Saved project carousel">
      {projects.map((item) => (
        <p key={item._id}>{item.title}</p>
      ))}
    </div>
  ),
}));

const settled = (data) => ({ data, isPending: false, isError: false });
const home = () => (
  <MemoryRouter
    future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
  >
    <Home />
  </MemoryRouter>
);
beforeEach(() => {
  state.profile = settled({ fullName: "Alex Builder", tagline: "Developer" });
  state.projects = settled({ data: [] });
  for (const key of [
    "skills",
    "experience",
    "testimonials",
    "services",
    "education",
  ])
    state[key] = settled([]);
});

it("omits every empty collection from the homepage without empty headings or messages", () => {
  const { container } = render(home());
  for (const id of [
    "selected-work",
    "skills",
    "experience",
    "testimonials",
    "services",
    "education",
  ])
    expect(container.querySelector(`#${id}`)).toBeNull();
  expect(
    screen.queryByText(
      /no testimonials|check back soon|no experience|toolkit is being updated/i,
    ),
  ).toBeNull();
  expect(
    screen.getByRole("heading", {
      level: 1,
      name: "Thoughtful ideas. Lasting impact.",
    }),
  ).toBeTruthy();
});
it("does not show a placeholder hero when profile content is missing", () => {
  state.profile = settled(null);
  const { container } = render(home());
  expect(container.querySelector(".hero-layout")).toBeNull();
  expect(screen.queryByText(/a digital creator/)).toBeNull();
});
it("renders each section when its real content is available", () => {
  state.projects = settled({
    data: [{ _id: "p", title: "Project Alpha", slug: "alpha" }],
  });
  state.skills = settled([
    { _id: "s", name: "React", category: "Frontend", percentage: 90 },
  ]);
  state.experience = settled([
    {
      _id: "x",
      company: "Studio",
      role: "Engineer",
      startDate: "2023-01-01",
      isCurrent: true,
    },
  ]);
  state.testimonials = settled([
    {
      _id: "t",
      name: "Client",
      role: "Founder",
      message: "A thoughtful collaboration.",
      rating: 5,
    },
  ]);
  state.services = settled([
    {
      _id: "v",
      title: "Web development",
      description: "Useful digital experiences.",
      features: [],
    },
  ]);
  state.education = settled([
    {
      _id: "e",
      institution: "University",
      degree: "BSc",
      field: "Computing",
      startYear: 2020,
      endYear: 2024,
    },
  ]);
  const { container } = render(home());
  for (const id of [
    "selected-work",
    "skills",
    "experience",
    "testimonials",
    "services",
    "education",
  ])
    expect(container.querySelector(`#${id}`)).not.toBeNull();
  expect(screen.getByText("Project Alpha")).toBeTruthy();
  expect(screen.getByText("A thoughtful collaboration.")).toBeTruthy();
});
it("keeps loading feedback until the request settles and then removes an empty section", () => {
  state.projects = { data: undefined, isPending: true, isError: false };
  const { container, rerender } = render(home());
  expect(container.querySelector("#selected-work")).not.toBeNull();
  expect(screen.getAllByRole("status").length).toBeGreaterThan(0);
  state.projects = settled({ data: [] });
  rerender(home());
  expect(container.querySelector("#selected-work")).toBeNull();
});
it("removes sections after content is deleted while preserving other content", () => {
  state.projects = settled({
    data: [{ _id: "p", title: "Project Alpha", slug: "alpha" }],
  });
  state.testimonials = settled([
    { _id: "t", name: "Client", message: "Great work." },
  ]);
  const { container, rerender } = render(home());
  state.testimonials = settled([]);
  rerender(home());
  expect(container.querySelector("#testimonials")).toBeNull();
  expect(container.querySelector("#selected-work")).not.toBeNull();
});
it("omits unavailable collections on the homepage rather than showing empty content panels", () => {
  state.experience = { isPending: false, isError: true, data: undefined };
  state.projects = { isPending: false, isError: true, data: undefined };
  const { container } = render(home());
  expect(container.querySelector("#experience")).toBeNull();
  expect(container.querySelector("#selected-work")).toBeNull();
});
it("omits incomplete records that contain no displayable content", () => {
  state.experience = settled([{ _id: "x", role: "", company: "" }]);
  state.testimonials = settled([{ _id: "t", name: "", message: " " }]);
  state.education = settled([{ _id: "e", institution: "", degree: "" }]);
  const { container } = render(home());
  expect(container.querySelector("#experience")).toBeNull();
  expect(container.querySelector("#testimonials")).toBeNull();
  expect(container.querySelector("#education")).toBeNull();
});
it("keeps helpful empty states on dedicated pages", () => {
  render(
    <>
      <ExperienceSection showHero />
      <TestimonialsSection showHero />
      <EducationSection showHero />
    </>,
  );
  expect(
    screen.getByText("Experience will appear here as the portfolio grows."),
  ).toBeTruthy();
  expect(
    screen.getByText("Client feedback will appear here when available."),
  ).toBeTruthy();
  expect(
    screen.getByText("Education details will appear here when available."),
  ).toBeTruthy();
});

it("preserves real cached content when a background refresh fails", () => {
  state.projects = {
    data: { data: [{ _id: "p", title: "Cached project", slug: "cached" }] },
    isPending: false,
    isError: true,
  };
  state.experience = {
    data: [{ _id: "x", company: "Studio", role: "Engineer" }],
    isPending: false,
    isError: true,
  };
  render(home());
  expect(screen.getByText("Cached project")).toBeTruthy();
  expect(screen.getByText("Engineer")).toBeTruthy();
});
it("omits an unavailable profile while keeping other available homepage sections", () => {
  state.profile = { data: undefined, isPending: false, isError: true };
  state.projects = settled({
    data: [{ _id: "p", title: "Project Alpha", slug: "alpha" }],
  });
  const { container } = render(home());
  expect(container.querySelector(".hero-layout")).toBeNull();
  expect(screen.getByText("Project Alpha")).toBeTruthy();
  expect(screen.queryByText("A little trouble connecting.")).toBeNull();
});
