import { expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import DriftWall from "../components/reactbits/DriftWall";
it("opens real tiles through native buttons and excludes repeated copies from tab order", () => {
  const select = vi.fn();
  const item = { title: "Editorial image", image: "/editorial.webp", index: 0 };
  const { container } = render(
    <DriftWall items={[item]} columns={1} paused onItemClick={select} />,
  );
  const accessible = screen.getAllByRole("button", {
    name: "View Editorial image",
  });
  expect(accessible).toHaveLength(1);
  fireEvent.click(accessible[0]);
  expect(select).toHaveBeenCalledWith(item);
  const duplicates = [
    ...container.querySelectorAll('button[aria-hidden="true"]'),
  ];
  expect(duplicates.length).toBeGreaterThan(0);
  expect(duplicates.every((button) => button.tabIndex === -1)).toBe(true);
});
