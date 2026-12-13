import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import ProjectCarousel from "../components/ui/ProjectCarousel";
import CreativeDriftWall from "../components/ui/CreativeDriftWall";
import PortfolioCursor from "../components/ui/PortfolioCursor";
import { SkillsSection } from "../pages/public/Skills";

const state = vi.hoisted(() => ({
  reduced: false,
  previous: vi.fn(),
  next: vi.fn(),
  skills: [],
}));
vi.mock("framer-motion", async () => ({
  ...(await vi.importActual("framer-motion")),
  useReducedMotion: () => state.reduced,
}));
vi.mock("../hooks/usePortfolioData", () => ({
  useSkills: () => ({ data: state.skills, isPending: false, isError: false }),
  useSettings: () => ({ data: {} }),
}));
vi.mock("../components/reactbits/CircularCarousel", async () => {
  const { useImperativeHandle } = await import("react");
  return {
    default: function TestCarousel({
      items,
      controlsRef,
      autoplay,
      onChange,
      onItemClick,
    }) {
      useImperativeHandle(controlsRef, () => ({
        previous: state.previous,
        next: state.next,
      }));
      return (
        <div aria-label="Test project carousel" data-autoplay={autoplay}>
          {items.map((item, index) => (
            <button
              key={item.href}
              onClick={() => {
                onChange(index);
                onItemClick(item, index);
              }}
            >
              Select {item.title}
            </button>
          ))}
        </div>
      );
    },
  };
});
vi.mock("../components/reactbits/DriftWall", () => ({
  default: ({ items, onItemClick }) => (
    <div>
      {items.map((item) => (
        <button key={item.index} onClick={() => onItemClick(item)}>
          <img src={item.image} alt={item.title} />
          {item.subtitle}
        </button>
      ))}
    </div>
  ),
}));

const projects = [
  {
    _id: "1",
    title: "First build",
    slug: "first",
    category: "Web",
    coverImage: { url: "/first.webp" },
  },
  { _id: "2", title: "Second build", slug: "second", category: "App" },
];
function Location() {
  const location = useLocation();
  return <output aria-label="Current path">{location.pathname}</output>;
}
const withRouter = (ui, path = "/") =>
  render(
    <MemoryRouter
      initialEntries={[path]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      {ui}
      <Location />
    </MemoryRouter>,
  );
beforeEach(() => {
  state.reduced = false;
  state.skills = [
    { _id: "react", name: "React", category: "Frontend", percentage: 90 },
    { _id: "css", name: "CSS", category: "Frontend", percentage: 85 },
    { _id: "node", name: "Node.js", category: "Backend", percentage: 80 },
  ];
});

describe("project carousel", () => {
  it("provides pause and previous/next controls", () => {
    withRouter(<ProjectCarousel projects={projects} />);
    fireEvent.click(screen.getByRole("button", { name: "Pause carousel" }));
    expect(
      screen.getByLabelText("Test project carousel").dataset.autoplay,
    ).toBe("off");
    fireEvent.click(screen.getByRole("button", { name: "Previous project" }));
    fireEvent.click(screen.getByRole("button", { name: "Next project" }));
    expect(state.previous).toHaveBeenCalledOnce();
    expect(state.next).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole("button", { name: "Play carousel" }));
    expect(
      screen.getByLabelText("Test project carousel").dataset.autoplay,
    ).toBe("drift");
  });
  it("updates the selected project and opens its correct route", () => {
    withRouter(<ProjectCarousel projects={projects} />);
    fireEvent.click(
      screen.getByRole("button", { name: "Select Second build" }),
    );
    expect(
      screen.getByRole("link", { name: /View project/ }).getAttribute("href"),
    ).toBe("/projects/second");
    fireEvent.click(screen.getByRole("link", { name: /View project/ }));
    expect(screen.getByLabelText("Current path").textContent).toBe(
      "/projects/second",
    );
  });
  it("uses real project links and static cards for reduced motion", () => {
    state.reduced = true;
    withRouter(<ProjectCarousel projects={projects} />);
    expect(screen.queryByLabelText("Test project carousel")).toBeNull();
    expect(screen.getAllByRole("img")).toHaveLength(2);
    expect(
      screen.getByRole("img", { name: "Second build" }).getAttribute("src"),
    ).toMatch(/^data:image\/svg\+xml/);
  });
  it("never inserts demo projects when the portfolio is empty", () => {
    withRouter(<ProjectCarousel projects={[]} />);
    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.queryByLabelText("Test project carousel")).toBeNull();
  });
  it("shows a single project without an empty rotating ring", () => {
    withRouter(<ProjectCarousel projects={projects.slice(0, 1)} />);
    expect(screen.queryByLabelText("Test project carousel")).toBeNull();
    expect(
      screen.getByRole("link", { name: /First build/ }).getAttribute("href"),
    ).toBe("/projects/first");
  });
});

it("maps video edits to lightweight previews and preserves the selected index", () => {
  const select = vi.fn();
  render(
    <CreativeDriftWall
      items={[
        {
          title: "A film",
          mediaType: "video",
          media: { url: "/large-film.mp4" },
        },
        { title: "A photo", mediaType: "image", media: { url: "/photo.webp" } },
      ]}
      onSelect={select}
      paused={false}
    />,
  );
  expect(
    screen.getByRole("img", { name: "A film" }).getAttribute("src"),
  ).toMatch(/^data:image\/svg\+xml/);
  fireEvent.click(screen.getByRole("button", { name: "A photo Explore edit" }));
  expect(select).toHaveBeenCalledWith(1);
  expect(document.querySelector("video")).toBeNull();
});

it("filters the skill explorer and shows the selected technology", async () => {
  render(<SkillsSection />);
  const reactHeading = screen.getByRole("heading", { name: "React" });
  expect(reactHeading).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: /CSS/ }));
  expect(await screen.findByRole("heading", { name: "CSS" })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: /Backend/ }));
  expect(await screen.findByRole("heading", { name: "Node.js" })).toBeTruthy();
  expect(screen.queryByRole("button", { name: /^CSS/ })).toBeNull();
});

it("does not mount the portfolio cursor on admin routes", () => {
  const { container } = withRouter(<PortfolioCursor />, "/admin");
  expect(container.querySelector(".portfolio-cursor")).toBeNull();
});
it("labels the public cursor when hovering an interactive target", () => {
  const { container } = withRouter(
    <>
      <PortfolioCursor />
      <button data-cursor="drag">Explore projects</button>
    </>,
  );
  const target = screen.getByRole("button", { name: "Explore projects" });
  const event = new Event("pointermove", { bubbles: true });
  Object.defineProperties(event, {
    pointerType: { value: "mouse" },
    clientX: { value: 40 },
    clientY: { value: 60 },
  });
  target.dispatchEvent(event);
  expect(container.querySelector(".portfolio-cursor").dataset.mode).toBe(
    "drag",
  );
  expect(container.querySelector(".portfolio-cursor").dataset.visible).toBe(
    "true",
  );
});

it.each([
  ["touch input", false, false],
  ["reduced motion", true, true],
])("keeps the decorative cursor inactive for %s", (_, fine, reduced) => {
  const query = { addEventListener: vi.fn(), removeEventListener: vi.fn() };
  window.matchMedia
    .mockReturnValueOnce({ ...query, matches: fine })
    .mockReturnValueOnce({ ...query, matches: reduced });
  const { container } = withRouter(<PortfolioCursor />);
  const event = new Event("pointermove", { bubbles: true });
  Object.defineProperty(event, "pointerType", { value: "mouse" });
  document.dispatchEvent(event);
  expect(container.querySelector(".portfolio-cursor").dataset.visible).toBe(
    "false",
  );
});
