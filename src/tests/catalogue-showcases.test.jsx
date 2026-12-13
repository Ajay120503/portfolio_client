import { beforeEach, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import ProjectShowcase from "../components/ui/ProjectShowcase";
import ServiceShowcase from "../components/ui/ServiceShowcase";
import EducationShowcase from "../components/ui/EducationShowcase";
const state = vi.hoisted(() => ({
  compact: true,
  reduced: false,
  webgl: false,
  focus: vi.fn(),
}));
vi.mock("../hooks/useGalleryCapabilities", () => ({
  useGalleryCapabilities: () => state,
}));
vi.mock("../components/reactbits/AccordionGallery", () => ({
  default: ({ items, onActiveChange, activeIndex }) => (
    <div aria-label="Service accordion gallery">
      {items.map((item, index) => (
        <button
          key={item.label}
          aria-pressed={activeIndex === index}
          onClick={() => onActiveChange(index)}
        >
          Select {item.label}
        </button>
      ))}
    </div>
  ),
}));
vi.mock("../components/reactbits/DepthCarousel", () => ({
  default: ({ items, renderItem }) => (
    <div aria-label="Education depth carousel">{renderItem(items[0])}</div>
  ),
}));
vi.mock("../components/reactbits/CircularGallery", async () => {
  const { useImperativeHandle } = await import("react");
  return {
    default: function MockCircularGallery({
      items,
      onActiveChange,
      controlsRef,
    }) {
      useImperativeHandle(controlsRef, () => ({ focus: state.focus }));
      return (
        <div aria-label="Circular project gallery">
          {items.map((item, index) => (
            <button key={item.href} onClick={() => onActiveChange(index)}>
              Focus {item.title}
            </button>
          ))}
        </div>
      );
    },
  };
});
vi.mock("../components/reactbits/FlexCarousel", async () => {
  const { useImperativeHandle } = await import("react");
  return {
    default: function MockFlexCarousel({ items, onSelect, controlsRef }) {
      useImperativeHandle(controlsRef, () => ({ focus: state.focus }));
      return (
        <div aria-label="Flex project gallery">
          {items.map((item, index) => (
            <button key={item.href} onClick={() => onSelect(index, item)}>
              Open {item.title}
            </button>
          ))}
        </div>
      );
    },
  };
});
const projects = [
  {
    _id: "p1",
    title: "First project",
    slug: "first",
    description: "A thoughtful design.",
  },
  {
    _id: "p2",
    title: "Second project",
    slug: "second",
    description: "Another direction.",
  },
];
const services = Array.from({ length: 6 }, (_, index) => ({
  _id: `s${index}`,
  title: `Service ${index + 1}`,
  description: "A long description of creative work. ".repeat(60),
  features: ["Research", "Design", "Delivery"],
  price: "Let’s discuss",
}));
const education = [
  {
    _id: "e1",
    degree: "BSc",
    institution: "First University",
    field: "Design",
    startYear: 2020,
    endYear: 2024,
  },
  {
    _id: "e2",
    degree: "MSc",
    institution: "Second University",
    field: "Creative technology",
    startYear: 2024,
    endYear: 2026,
  },
];
function Location() {
  const location = useLocation();
  return <output aria-label="Current route">{location.pathname}</output>;
}
const route = (ui) =>
  render(
    <MemoryRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      {ui}
      <Location />
    </MemoryRouter>,
  );
beforeEach(() => {
  state.compact = true;
  state.reduced = false;
  state.webgl = false;
});
it("uses one readable project card on small screens and keeps the actual detail links", () => {
  const { container } = route(<ProjectShowcase projects={projects} />);
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(1);
  expect(container.querySelector("canvas")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Next projects" }));
  expect(screen.getByRole("heading", { name: "Second project" })).toBeTruthy();
  expect(
    screen.getByRole("link", { name: "View project" }).getAttribute("href"),
  ).toBe("/projects/second");
});
it("switches desktop projects between Circular Gallery and Flex Carousel", async () => {
  state.compact = false;
  state.webgl = true;
  route(<ProjectShowcase projects={projects} />);
  expect(await screen.findByLabelText("Circular project gallery")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Next project" }));
  expect(state.focus).toHaveBeenCalledWith(1);
  fireEvent.click(screen.getByRole("button", { name: "Flex carousel" }));
  expect(await screen.findByLabelText("Flex project gallery")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Open Second project" }));
  expect(screen.getByLabelText("Current route").textContent).toBe(
    "/projects/second",
  );
});
it("keeps full service descriptions behind an explicit disclosure instead of a tall column", () => {
  route(<ServiceShowcase services={services} />);
  const full = screen.getByText(services[0].description.trim());
  expect(full.closest("details").open).toBe(false);
  expect(screen.getByRole("link", { name: "Discuss Service 1" })).toBeTruthy();
  fireEvent.click(screen.getByText("Read full description"));
  expect(full.closest("details").open).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "Next services" }));
  expect(screen.getByRole("heading", { name: "Service 2" })).toBeTruthy();
});
it("reuses the accordion for additional groups so no service is dropped", () => {
  state.compact = false;
  route(<ServiceShowcase services={services} />);
  expect(
    screen.getAllByRole("button", { name: /^Select Service/ }),
  ).toHaveLength(4);
  fireEvent.click(screen.getByRole("button", { name: "Select Service 3" }));
  expect(screen.getByRole("heading", { name: "Service 3" })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Next services group" }));
  expect(screen.getByRole("heading", { name: "Service 5" })).toBeTruthy();
  expect(
    screen.getAllByRole("button", { name: /^Select Service/ }),
  ).toHaveLength(2);
});
it("uses a full-width education pager on small screens and a depth rail on desktop", () => {
  const { rerender } = route(<EducationShowcase items={education} />);
  expect(screen.queryByLabelText("Education depth carousel")).toBeNull();
  expect(screen.getByRole("heading", { name: "BSc" })).toBeTruthy();
  fireEvent.click(
    screen.getByRole("button", { name: "Next education records" }),
  );
  expect(screen.getByRole("heading", { name: "MSc" })).toBeTruthy();
  state.compact = false;
  rerender(
    <MemoryRouter>
      <EducationShowcase items={education} />
    </MemoryRouter>,
  );
  expect(screen.getByLabelText("Education depth carousel")).toBeTruthy();
});
it("keeps every record reachable without 3D effects for reduced motion", () => {
  state.compact = false;
  state.reduced = true;
  state.webgl = true;
  route(<EducationShowcase items={education} />);
  expect(screen.queryByLabelText("Education depth carousel")).toBeNull();
  fireEvent.click(
    screen.getByRole("button", { name: "Next education records" }),
  );
  expect(screen.getByRole("heading", { name: "MSc" })).toBeTruthy();
});
it("does not add gallery samples when there is no saved content", () => {
  const { container } = route(
    <>
      <ProjectShowcase projects={[]} />
      <ServiceShowcase services={[]} />
      <EducationShowcase items={[]} />
    </>,
  );
  expect(container.querySelector("article")).toBeNull();
  expect(screen.queryByRole("region")).toBeNull();
});
