import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight, Eye, EyeOff, Check, BookOpen } from "lucide-react";
import { toast } from "react-toastify";
import { useAuth } from "../../hooks/useAuth";
import "./Auth.scss";
export default function AuthForm({ registering = false }) {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [fields, setFields] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [visible, setVisible] = useState(false);
  const change = (e) => {
    setFields({ ...fields, [e.target.name]: e.target.value });
    setError("");
  };
  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setError("");
    if (registering && fields.password !== fields.confirmPassword) {
      setError("Mật khẩu xác nhận không khớp");
      return;
    }
    setBusy(true);
    try {
      const result = await (registering
        ? register({
            name: fields.name.trim(),
            email: fields.email.trim(),
            password: fields.password,
          })
        : login({ email: fields.email.trim(), password: fields.password }));
      if (result.success) {
        toast.success(
          registering ? "Đăng ký thành công!" : "Đăng nhập thành công!",
        );
        navigate("/homepage");
      } else setError(result.error || "Chưa thể xử lý. Vui lòng thử lại.");
    } catch {
      setError("Có lỗi xảy ra, vui lòng thử lại");
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="ths-auth">
      <aside className="ths-auth__story">
        <span className="ths-auth__badge">
          <BookOpen size={19} /> Luyện thi TOEIC online
        </span>
        <h1>
          Luyện TOEIC
          <br />
          <em>
            Tiến bộ
            <br />
            mỗi ngày.
          </em>
        </h1>
        <p>
          Listening & Reading, từng Part một.
          <br />
          Xây tự tin từ mỗi lần tiến bộ.
        </p>
        <ul>
          {[
            "Luyện TOEIC theo từng kỹ năng",
            "Lưu kết quả, nhìn lại hành trình",
            "Học cùng trợ lý AI",
          ].map((text) => (
            <li key={text}>
              <Check size={16} />
              {text}
            </li>
          ))}
        </ul>
        <div className="ths-auth__decoration" aria-hidden="true">
          <span>TOEIC.</span>
          <span>Listening & Reading ↗</span>
        </div>
      </aside>
      <div className="ths-auth__form">
        <p className="ths-eyebrow">
          {registering ? "BẮT ĐẦU HÀNH TRÌNH" : "Tiếp tục luyện TOEIC"}
        </p>
        <h2>
          {registering ? "Tạo tài khoản của bạn" : "Học tiếp cùng nhau nhé."}
        </h2>
        <p>
          {registering
            ? "Góc học tập riêng của bạn bắt đầu từ đây."
            : "Đăng nhập để tiếp tục lưu lại tiến bộ mỗi ngày."}
        </p>
        <form onSubmit={submit} aria-busy={busy}>
          {registering && (
            <div className="ths-field">
              <label htmlFor="auth-name">Họ tên</label>
              <input
                id="auth-name"
                name="name"
                autoComplete="name"
                required
                maxLength={80}
                value={fields.name}
                onChange={change}
                placeholder="Bạn muốn được gọi là gì?"
                disabled={busy}
              />
            </div>
          )}
          <div className="ths-field">
            <label htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={200}
              value={fields.email}
              onChange={change}
              placeholder="ban@example.com"
              disabled={busy}
            />
          </div>
          <div className="ths-field">
            <label htmlFor="auth-password">Mật khẩu</label>
            <div className="ths-password">
              <input
                id="auth-password"
                name="password"
                type={visible ? "text" : "password"}
                autoComplete={registering ? "new-password" : "current-password"}
                required
                minLength={registering ? 8 : undefined}
                value={fields.password}
                onChange={change}
                placeholder={
                  registering ? "Tối thiểu 8 ký tự" : "Nhập mật khẩu của bạn"
                }
                disabled={busy}
              />
              <button
                type="button"
                onClick={() => setVisible(!visible)}
                aria-label={visible ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                aria-pressed={visible}
              >
                {visible ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          {registering && (
            <div className="ths-field">
              <label htmlFor="auth-confirm">Xác nhận mật khẩu</label>
              <input
                id="auth-confirm"
                name="confirmPassword"
                type={visible ? "text" : "password"}
                autoComplete="new-password"
                required
                minLength={8}
                value={fields.confirmPassword}
                onChange={change}
                placeholder="Nhập lại mật khẩu"
                disabled={busy}
              />
            </div>
          )}
          {error && (
            <p className="ths-auth__error" role="alert">
              {error}
            </p>
          )}
          <button className="ths-button" type="submit" disabled={busy}>
            {busy ? "Đang xử lý…" : registering ? "Tạo tài khoản" : "Đăng nhập"}
            {!busy && <ArrowUpRight size={18} />}
          </button>
          <p className="ths-auth__switch">
            {registering ? "Đã có tài khoản?" : "Chưa có tài khoản?"}{" "}
            <Link to={registering ? "/login" : "/register"}>
              {registering ? "Đăng nhập" : "Đăng ký miễn phí"}
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}
