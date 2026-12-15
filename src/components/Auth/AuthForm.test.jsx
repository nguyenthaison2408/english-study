import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { vi } from "vitest";
import AuthForm from "./AuthForm";

const { login, register } = vi.hoisted(() => ({
  login: vi.fn(),
  register: vi.fn(),
}));
vi.mock("../../hooks/useAuth", () => ({
  useAuth: () => ({ login, register }),
}));
vi.mock("react-toastify", () => ({ toast: { success: vi.fn() } }));

const mount = (registering) =>
  render(
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<AuthForm registering={registering} />} />
        <Route path="/homepage" element={<h1>Góc học tập</h1>} />
      </Routes>
    </MemoryRouter>,
  );

test("registration rejects mismatched passwords without sending an API request", async () => {
  register.mockReset();
  mount(true);
  const user = userEvent.setup();
  await user.type(screen.getByLabelText("Họ tên"), "Nguyễn Minh Anh");
  await user.type(screen.getByLabelText("Email"), "demo@example.com");
  await user.type(
    screen.getByLabelText("Mật khẩu", { exact: true }),
    "ValidPassword1",
  );
  await user.type(
    screen.getByLabelText("Xác nhận mật khẩu"),
    "AnotherPassword1",
  );
  await user.click(screen.getByRole("button", { name: "Tạo tài khoản" }));
  expect(screen.getByRole("alert")).toHaveTextContent(
    "Mật khẩu xác nhận không khớp",
  );
  expect(register).not.toHaveBeenCalled();
});

test("login retains entered values on failure and opens the dashboard after retry", async () => {
  login
    .mockReset()
    .mockResolvedValueOnce({
      success: false,
      error: "Email hoặc mật khẩu chưa đúng",
    })
    .mockResolvedValueOnce({ success: true });
  mount(false);
  const user = userEvent.setup();
  await user.type(screen.getByLabelText("Email"), "demo@example.com");
  await user.type(
    screen.getByLabelText("Mật khẩu", { exact: true }),
    "ValidPassword1",
  );
  await user.click(screen.getByRole("button", { name: "Đăng nhập" }));
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Email hoặc mật khẩu chưa đúng",
  );
  expect(screen.getByLabelText("Email")).toHaveValue("demo@example.com");
  expect(screen.getByLabelText("Mật khẩu", { exact: true })).toHaveValue(
    "ValidPassword1",
  );
  await user.click(screen.getByRole("button", { name: "Đăng nhập" }));
  await waitFor(() =>
    expect(
      screen.getByRole("heading", { name: "Góc học tập" }),
    ).toBeInTheDocument(),
  );
});
