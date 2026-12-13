import { expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { EditsSection } from "../pages/public/Edits";
const data = vi.hoisted(() => ({
  edits: [
    {
      _id: "photo",
      title: "First edit",
      category: "photo",
      mediaType: "image",
      media: { url: "/photo.jpg" },
      likes: 0,
      views: 0,
    },
    {
      _id: "comparison",
      title: "Before and after",
      category: "before-after",
      mediaType: "image",
      media: { url: "/after.jpg" },
      beforeImage: { url: "/before.jpg" },
      afterImage: { url: "/after.jpg" },
      likes: 1,
      views: 1,
    },
  ],
}));
vi.mock("../hooks/usePortfolioData", () => ({
  useEdits: () => ({ data: data.edits, isLoading: false }),
  useSettings: () => ({ data: {} }),
  useProfile: () => ({ data: {} }),
}));
vi.mock("../api", () => ({
  editsAPI: {
    getById: vi.fn(async () => ({ data: { data: { views: 2 } } })),
    like: vi.fn(async () => ({})),
  },
}));
vi.mock("../components/ui/CreativeDriftWall", () => ({
  default: ({ onSelect }) => (
    <button onClick={() => onSelect(1)}>Open comparison</button>
  ),
}));
it("opens drift tiles in a fixed viewer and restores focus after Escape", async () => {
  render(<EditsSection />);
  const opener = screen.getByRole("button", { name: "Open comparison" });
  opener.focus();
  fireEvent.click(opener);
  const dialog = screen.getByRole("dialog", { name: "Creative edit viewer" });
  expect(dialog.parentElement).toBe(document.body);
  expect(dialog.className).toContain("fixed");
  expect(document.body.style.overflow).toBe("hidden");
  const slider = screen.getByRole("slider", {
    name: "Compare before and after",
  });
  fireEvent.change(slider, { target: { value: 0 } });
  expect(slider.value).toBe("0");
  expect(dialog.innerHTML).not.toContain("Infinity");
  fireEvent.change(slider, { target: { value: 100 } });
  expect(slider.value).toBe("100");
  fireEvent.keyDown(window, { key: "Escape" });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.body.style.overflow).toBe("");
  expect(document.activeElement).toBe(opener);
});
it("keeps a conventional grid available alongside the drift wall", () => {
  render(<EditsSection />);
  fireEvent.click(screen.getByRole("button", { name: "Browse grid" }));
  expect(screen.queryByRole("button", { name: "Open comparison" })).toBeNull();
  expect(screen.getByRole("heading", { name: "First edit" })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Drift wall" }));
  expect(screen.getByRole("button", { name: "Open comparison" })).toBeTruthy();
});
