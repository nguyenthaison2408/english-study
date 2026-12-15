import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ThemeProvider } from "./ThemeContext";
import ThemeToggle from "../components/UI/ThemeToggle";
test("website defaults to dark mode and preserves a user-selected light mode across remounts", async () => {
  localStorage.removeItem("ths-theme");
  const first = render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  );
  expect(screen.getByRole("switch", { name: "Dark mode" })).toHaveAttribute(
    "aria-checked",
    "true",
  );
  await waitFor(() =>
    expect(document.documentElement).toHaveAttribute("data-theme", "dark"),
  );
  fireEvent.click(screen.getByRole("switch", { name: "Dark mode" }));
  await waitFor(() => expect(localStorage.getItem("ths-theme")).toBe("light"));
  first.unmount();
  render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  );
  expect(screen.getByRole("switch", { name: "Dark mode" })).toHaveAttribute(
    "aria-checked",
    "false",
  );
  expect(document.documentElement).toHaveAttribute("data-theme", "light");
  localStorage.removeItem("ths-theme");
});
