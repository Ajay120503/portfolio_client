import { expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import AsyncButton from "../components/ui/AsyncButton";
import { ConfirmModal } from "../components/ui/Modal";

it("keeps both label tracks and the same icon slot when switching to busy", () => {
  const { rerender } = render(
    <AsyncButton busyLabel="Saving profile…" icon={<span>✓</span>}>
      Save
    </AsyncButton>,
  );
  const button = screen.getByRole("button", { name: "Save" });
  const labels = button.querySelector(".async-button-labels");
  const icon = button.querySelector(".async-button-icon");
  expect(labels.children).toHaveLength(2);
  expect(button.classList.contains("loading")).toBe(false);
  rerender(
    <AsyncButton busy busyLabel="Saving profile…" icon={<span>✓</span>}>
      Save
    </AsyncButton>,
  );
  const busy = screen.getByRole("button", { name: "Saving profile…" });
  expect(busy).toBe(button);
  expect(busy.querySelector(".async-button-labels")).toBe(labels);
  expect(busy.querySelector(".async-button-icon")).toBe(icon);
  expect(busy.getAttribute("aria-busy")).toBe("true");
  expect(busy.disabled).toBe(true);
  expect(labels.children[0].textContent).toBe("Save");
  expect(labels.children[1].textContent).toBe("Saving profile…");
});
it("prevents a second submit during a pending operation", () => {
  const click = vi.fn();
  const { rerender } = render(<AsyncButton onClick={click}>Save</AsyncButton>);
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(click).toHaveBeenCalledOnce();
  rerender(
    <AsyncButton busy onClick={click}>
      Save
    </AsyncButton>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Saving…" }));
  expect(click).toHaveBeenCalledOnce();
});
it("uses the stable button in destructive confirmation dialogs", () => {
  render(
    <ConfirmModal isOpen onClose={() => {}} onConfirm={() => {}} loading />,
  );
  const button = screen.getByRole("button", { name: "Deleting…" });
  expect(button.disabled).toBe(true);
  expect(button.classList.contains("loading")).toBe(false);
  expect(button.classList.contains("async-button")).toBe(true);
});
