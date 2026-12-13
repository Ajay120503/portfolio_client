import { expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import ContentPager from "../components/ui/ContentPager";
const items = [
  { _id: "1", title: "First" },
  { _id: "2", title: "Second" },
];
it("supports horizontal swipes on project images and ignores vertical scrolling", () => {
  render(
    <ContentPager
      items={items}
      label="items"
      renderItem={(item) => (
        <a href={`/${item._id}`}>
          <img src="/image.jpg" alt={item.title} />
        </a>
      )}
    />,
  );
  const image = screen.getByRole("img", { name: "First" });
  fireEvent.touchStart(image, { touches: [{ clientX: 250, clientY: 80 }] });
  fireEvent.touchEnd(image, { changedTouches: [{ clientX: 60, clientY: 85 }] });
  expect(screen.getByRole("img", { name: "Second" })).toBeTruthy();
  const second = screen.getByRole("img", { name: "Second" });
  fireEvent.touchStart(second, { touches: [{ clientX: 100, clientY: 50 }] });
  fireEvent.touchEnd(second, {
    changedTouches: [{ clientX: 105, clientY: 250 }],
  });
  expect(screen.getByRole("img", { name: "Second" })).toBeTruthy();
});
it("clamps selection safely if records are removed after loading", () => {
  const { rerender } = render(
    <ContentPager
      items={items}
      label="items"
      renderItem={(item) => <h3>{item.title}</h3>}
    />,
  );
  fireEvent.click(screen.getByRole("button", { name: "Next items" }));
  rerender(
    <ContentPager
      items={items.slice(0, 1)}
      label="items"
      renderItem={(item) => <h3>{item.title}</h3>}
    />,
  );
  expect(screen.getByRole("heading", { name: "First" })).toBeTruthy();
  expect(screen.queryByRole("button")).toBeNull();
});
