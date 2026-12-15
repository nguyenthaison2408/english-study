import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import Brand from "../UI/Brand";
import ThemeToggle from "../UI/ThemeToggle";
import "./AuthForm.scss";
export default function AdminLogin() {
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [show, setShow] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const { login, logout } = useAuth(),
    navigate = useNavigate();
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await login({ email: email.trim(), password });
      if (!res.success)
        setError(res.error || "Chưa đăng nhập được, hãy thử lại.");
      else if (res.data.user?.role === "admin") navigate("/admin");
      else {
        logout();
        setError("Tài khoản này không có quyền quản trị.");
      }
    } catch {
      setError("Chưa kết nối được máy chủ, hãy thử lại.");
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
        <h1>Đăng nhập quản trị</h1>
        <p className="auth-subtitle">
          Quản lý đề thi TOEIC, học viên và phản hồi.
        </p>
        <form onSubmit={submit} className="auth-form" aria-busy={busy}>
          <div className="admin-auth-field">
            <label htmlFor="admin-email">Email</label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              disabled={busy}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="admin-auth-field">
            <label htmlFor="admin-password">Mật khẩu</label>
            <div className="admin-password-field">
              <input
                id="admin-password"
                type={show ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                disabled={busy}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                aria-label={show ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                aria-pressed={show}
                onClick={() => setShow((v) => !v)}
              >
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          {error && (
            <p role="alert" className="admin-auth-error">
              {error}
            </p>
          )}
          <button type="submit" className="auth-btn" disabled={busy}>
            {busy ? "Đang đăng nhập…" : "Đăng nhập"}
          </button>
        </form>
        <p className="auth-switch">
          Thêm quản trị viên? <Link to="/adminregister">Tạo tài khoản</Link>
        </p>
        <Link className="admin-auth-back" to="/login">
          Về đăng nhập học viên
        </Link>
      </section>
    </main>
  );
}
