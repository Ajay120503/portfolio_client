import { MemoryRouter } from "react-router-dom";
import { expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { TestimonialsSection } from "../pages/public/TestimonialsSection";
const state = vi.hoisted(() => ({ data: [] }));
vi.mock("../hooks/usePortfolioData", () => ({
  useTestimonials: () => state,
  useSettings: () => ({ data: {} }),
}));
vi.mock("../components/ui/SectionReveal", () => ({
  default: ({ children, className }) => (
    <div className={className}>{children}</div>
  ),
}));
it("shows signed feedback without inventing ratings or displaying hidden testimonials", () => {
  state.data = [
    {
      _id: "1",
      name: "Alex",
      message: "A thoughtful collaboration.",
      role: "Designer",
      rating: 4,
    },
    {
      _id: "2",
      name: "Sam",
      message: "Clear and considered work.",
      role: "Founder",
    },
    {
      _id: "3",
      name: "Hidden client",
      message: "An unpublished review.",
      isVisible: false,
    },
  ];
  render(
    <MemoryRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <TestimonialsSection />
    </MemoryRouter>,
  );
  expect(screen.getByText("A thoughtful collaboration.")).toBeTruthy();
  expect(screen.getByRole("img", { name: "4 out of 5 stars" })).toBeTruthy();
  expect(screen.queryByRole("img", { name: "5 out of 5 stars" })).toBeNull();
  expect(screen.queryByText("Hidden client")).toBeNull();
  expect(screen.getByText("Sam")).toBeTruthy();
});
