import { useState } from "react";
import { expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import AccordionGallery from "../components/reactbits/AccordionGallery";
import DepthCarousel from "../components/reactbits/DepthCarousel";
it("keeps controlled accordion selection synchronized from the first render", () => {
  function Harness() {
    const [active, setActive] = useState(1);
    return (
      <AccordionGallery
        items={[
          { label: "Design", image: "/design.svg" },
          { label: "Editing", image: "/edit.svg" },
        ]}
        activeIndex={active}
        onActiveChange={setActive}
        trigger="click"
        duration={0}
      />
    );
  }
  render(<Harness />);
  expect(
    screen
      .getByRole("button", { name: "Select Editing" })
      .getAttribute("aria-pressed"),
  ).toBe("true");
  fireEvent.click(screen.getByRole("button", { name: "Select Design" }));
  expect(
    screen
      .getByRole("button", { name: "Select Design" })
      .getAttribute("aria-pressed"),
  ).toBe("true");
});
it("renders actual education content on the depth rail and allows ordinary vertical page scrolling", () => {
  render(
    <DepthCarousel
      items={[
        { title: "First qualification" },
        { title: "Second qualification" },
      ]}
      renderItem={(item) => <h3>{item.title}</h3>}
      duration={0}
    />,
  );
  expect(
    screen.getByRole("heading", { name: "First qualification" }),
  ).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
  expect(
    screen.getByRole("heading", { name: "Second qualification" }),
  ).toBeTruthy();
  const wheel = new WheelEvent("wheel", {
    deltaY: 120,
    deltaX: 0,
    bubbles: true,
    cancelable: true,
  });
  screen
    .getByRole("group", { name: "Education carousel" })
    .dispatchEvent(wheel);
  expect(wheel.defaultPrevented).toBe(false);
});
