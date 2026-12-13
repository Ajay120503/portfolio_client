import { expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import EditViewer from "../components/ui/EditViewer";
const items = [
  {
    _id: "a",
    title: "Portrait poster",
    description: "A detailed design story.\n".repeat(150),
    mediaType: "image",
    category: "photo",
    media: { url: "/portrait.jpg" },
    tools: ["Photoshop", "Figma"],
    tags: ["Poster"],
    likes: 3,
    views: 8,
  },
  {
    _id: "b",
    title: "Compare the edit",
    mediaType: "image",
    category: "before-after",
    media: { url: "/after.jpg" },
    beforeImage: { url: "/before.jpg" },
    afterImage: { url: "/after.jpg" },
  },
];
it("separates a long description from the media stage and keeps the viewer controls present", () => {
  render(<EditViewer items={items} startIndex={0} onClose={() => {}} />);
  const aside = screen.getByRole("complementary", { name: "Portrait poster" });
  expect(aside.classList.contains("edit-viewer-details")).toBe(true);
  expect(aside.textContent).toContain("Figma");
  expect(aside.textContent).toContain("Poster");
  expect(
    screen
      .getByRole("img", { name: "Portrait poster" })
      .closest(".edit-viewer-media"),
  ).toBeTruthy();
  expect(
    screen.getByRole("button", { name: "Previous creative edit" }).disabled,
  ).toBe(true);
  expect(
    screen.getByRole("button", { name: "Next creative edit" }).disabled,
  ).toBe(false);
  expect(
    screen.getByRole("button", { name: "Close creative edit viewer" }),
  ).toBeTruthy();
});
it("navigates between edits without letting slider keys change the current item", () => {
  const view = vi.fn();
  render(
    <EditViewer
      items={items}
      startIndex={1}
      onClose={() => {}}
      onView={view}
    />,
  );
  const slider = screen.getByRole("slider", {
    name: "Compare before and after",
  });
  slider.focus();
  fireEvent.keyDown(slider, { key: "ArrowLeft" });
  expect(
    screen.getByRole("heading", { name: "Compare the edit" }),
  ).toBeTruthy();
  const dialog = screen.getByRole("dialog");
  dialog.scrollTop = 400;
  fireEvent.click(
    screen.getByRole("button", { name: "Previous creative edit" }),
  );
  expect(dialog.scrollTop).toBe(0);
  expect(screen.getByRole("heading", { name: "Portrait poster" })).toBeTruthy();
  fireEvent.keyDown(window, { key: "ArrowRight" });
  expect(
    screen.getByRole("heading", { name: "Compare the edit" }),
  ).toBeTruthy();
  expect(view.mock.calls.map(([id]) => id)).toEqual(["b", "a"]);
});
it("shows an actionable fallback for failed media without losing the edit description", () => {
  render(<EditViewer items={items} startIndex={0} onClose={() => {}} />);
  fireEvent.error(screen.getByRole("img", { name: "Portrait poster" }));
  expect(screen.getByText("This preview couldn’t load.")).toBeTruthy();
  expect(
    screen.getByRole("link", { name: "Open original" }).getAttribute("href"),
  ).toBe("/portrait.jpg");
  expect(screen.getByRole("heading", { name: "Behind the edit" })).toBeTruthy();
});
it("allows a video to be played through its native controls without forcing autoplay", () => {
  const { container } = render(
    <EditViewer
      items={[
        {
          _id: "v",
          title: "Short film",
          mediaType: "video",
          media: { url: "/film.mp4" },
        },
      ]}
      startIndex={0}
      onClose={() => {}}
    />,
  );
  const video = container.querySelector("video");
  expect(video.controls).toBe(true);
  expect(video.autoplay).toBe(false);
  expect(video.getAttribute("preload")).toBe("metadata");
});
