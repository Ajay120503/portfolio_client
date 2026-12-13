import { expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Contact from "../pages/public/Contact";
const submit = vi.hoisted(() => vi.fn());
vi.mock("../api", () => ({ contactAPI: { submit } }));
vi.mock("../hooks/usePortfolioData", () => ({
  useSettings: () => ({ data: {} }),
  useProfile: () => ({
    data: {
      isAvailableForWork: false,
      socialLinks: { github: "https://github.com/example" },
    },
  }),
}));
vi.mock("../components/layout/Navbar", () => ({
  default: () => <nav>Navigation</nav>,
}));
vi.mock("../components/layout/Footer", () => ({
  default: () => <footer>Footer</footer>,
}));
vi.mock("../components/ui/SectionReveal", () => ({
  default: ({ children, className }) => (
    <div className={className}>{children}</div>
  ),
}));
it("validates the brief, preserves a failed draft, and clears it only after successful delivery", async () => {
  submit.mockRejectedValueOnce(new Error("Offline")).mockResolvedValueOnce({});
  render(<Contact />);
  fireEvent.click(screen.getByRole("button", { name: /Send your message/ }));
  await screen.findByText("Please enter at least 2 characters.");
  expect(submit).not.toHaveBeenCalled();
  fireEvent.change(screen.getByLabelText(/Your name/), {
    target: { value: "Alex" },
  });
  fireEvent.change(screen.getByLabelText(/Email address/), {
    target: { value: "alex@example.com" },
  });
  fireEvent.click(screen.getByRole("button", { name: "A new project" }));
  fireEvent.change(screen.getByLabelText(/A little more about it/), {
    target: { value: "A thoughtful new portfolio website." },
  });
  fireEvent.click(screen.getByRole("button", { name: /Send your message/ }));
  await screen.findByText(/Your draft is still here/);
  expect(screen.getByLabelText(/Your name/).value).toBe("Alex");
  expect(screen.getByLabelText(/What’s on your mind/).value).toBe(
    "A new project",
  );
  fireEvent.click(screen.getByRole("button", { name: /Send your message/ }));
  await screen.findByText(/Your message is on its way/);
  await waitFor(() =>
    expect(screen.getByLabelText(/Your name/).value).toBe(""),
  );
  expect(submit).toHaveBeenCalledTimes(2);
  expect(screen.queryByText(/Available for new projects/)).toBeNull();
});
