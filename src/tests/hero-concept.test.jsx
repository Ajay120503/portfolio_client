import { expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import HeroCreativePanel from "../components/ui/HeroCreativePanel";
vi.mock("../components/ui/PortfolioTilt", () => ({
  default: ({ src, alt }) => <img src={src} alt={alt} />,
}));
it("turns the hero idea board into an accessible creative process preview", () => {
  render(
    <HeroCreativePanel
      profile={{
        fullName: "Rohit",
        avatar: { url: "/portrait.jpg" },
        isAvailableForWork: false,
      }}
    />,
  );
  expect(screen.getByRole("img", { name: "Rohit" })).toBeTruthy();
  expect(
    screen.getByRole("button", { name: "Sketch" }).getAttribute("aria-pressed"),
  ).toBe("true");
  fireEvent.click(screen.getByRole("button", { name: "Shape" }));
  expect(
    screen.getByRole("heading", { name: "Find the form. Keep the feeling." }),
  ).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Share" }));
  expect(
    screen.getByRole("heading", { name: "Make something worth sharing." }),
  ).toBeTruthy();
  expect(screen.queryByText("Open to creative collaborations")).toBeNull();
});
