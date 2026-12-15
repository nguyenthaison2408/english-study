import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../utils/axios.config";
import Brand from "../UI/Brand";
import ThemeToggle from "../UI/ThemeToggle";
import "./AuthForm.scss";
export default function AdminRegister() {
  const [form, setForm] = useState({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    }),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const navigate = useNavigate();
  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    setError("");
    if (form.password !== form.confirmPassword) {
      setError("Mật khẩu xác nhận chưa khớp.");
      return;
    }
    setBusy(true);
    try {
      await api.post("/users/admin/register", {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      navigate("/admin/manage-users");
    } catch (e) {
      setError(
        e.response?.data?.message ||
          "Chưa tạo được tài khoản. Bạn cần đăng nhập bằng tài khoản quản trị có quyền.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="auth-container admin-auth">
      <div className="admin-auth-top">
        <Brand />
        <ThemeToggle compact />
      </div>
      <section className="auth-card">
        <p className="admin-auth-kicker">THS English / Quản trị</p>
        <h1>Thêm quản trị viên</h1>
        <p className="auth-subtitle">
          Chỉ quản trị viên đang đăng nhập mới có thể tạo tài khoản quản trị
          khác.
        </p>
        <form onSubmit={submit} className="auth-form" aria-busy={busy}>
          {[
            ["name", "Họ và tên", "text", "name"],
            ["email", "Email", "email", "email"],
            ["password", "Mật khẩu", "password", "new-password"],
            [
              "confirmPassword",
              "Nhập lại mật khẩu",
              "password",
              "new-password",
            ],
          ].map(([key, label, type, complete]) => (
            <div key={key} className="admin-auth-field">
              <label htmlFor={"admin-register-" + key}>{label}</label>
              <input
                id={"admin-register-" + key}
                name={key}
                type={type}
                autoComplete={complete}
                required
                disabled={busy}
                value={form[key]}
                onChange={(e) =>
                  setForm((v) => ({ ...v, [key]: e.target.value }))
                }
              />
            </div>
          ))}
          {error && (
            <p className="admin-auth-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="auth-btn" disabled={busy}>
            {busy ? "Đang tạo…" : "Tạo tài khoản"}
          </button>
        </form>
        <p className="auth-switch">
          <Link to="/admin">Về trang quản trị</Link> ·{" "}
          <Link to="/adminlogin">Đăng nhập quản trị</Link>
        </p>
      </section>
    </main>
  );
}
