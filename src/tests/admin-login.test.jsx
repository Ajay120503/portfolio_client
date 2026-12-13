import { expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Login from "../pages/admin/Login";
const login = vi.hoisted(() => vi.fn(() => new Promise(() => {})));
vi.mock("../context/AuthContext", () => ({
  useAuth: () => ({ login, isAuthenticated: false }),
}));
vi.mock("../hooks/usePortfolioData", () => ({
  useSettings: () => ({ data: { defaultTheme: "black" } }),
}));
it("keeps the sign-in button styled and reserved while credentials are being checked", () => {
  render(
    <MemoryRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Login />
    </MemoryRouter>,
  );
  fireEvent.change(screen.getByLabelText("Email Address"), {
    target: { value: "test@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "test-only-password" },
  });
  const button = screen.getByRole("button", { name: "Access Dashboard" });
  const reserve = button.querySelector(".async-button-labels");
  fireEvent.click(button);
  const busy = screen.getByRole("button", { name: "Signing in…" });
  expect(busy).toBe(button);
  expect(busy.querySelector(".async-button-labels")).toBe(reserve);
  expect(busy.classList.contains("btn-primary")).toBe(true);
  expect(busy.disabled).toBe(true);
  expect(login).toHaveBeenCalledOnce();
});
