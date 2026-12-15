import UserName from "../UI/UserName";
import { WalletButton } from "../../contexts/WalletContext";
import ThemeToggle from "../UI/ThemeToggle";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Dropdown, Offcanvas } from "react-bootstrap";
import {
  Menu,
  ArrowUpRight,
  LogOut,
  UserRound,
  LayoutDashboard,
  ChevronDown,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import Brand from "../UI/Brand";
import Avatar from "../UI/Avatar";
import "./Header.scss";
const links = [
  ["/", "Trang chủ"],
  ["/exams", "Luyện thi TOEIC"],
  ["/vocab", "Từ vựng TOEIC"],
  ["/forum", "Cộng đồng TOEIC"],
];
export default function Header() {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const nav = (
    <>
      {links.map(([to, label]) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          onClick={() => setOpen(false)}
        >
          {label}
        </NavLink>
      ))}
    </>
  );
  return (
    <header className="ths-header">
      <div className="ths-header__inner">
        <Brand />
        <nav className="ths-header__nav" aria-label="Điều hướng chính">
          {nav}
        </nav>
        <div className="ths-header__actions">
          <ThemeToggle compact />
          <WalletButton compact />
          {loading ? (
            <span role="status">Đang tải…</span>
          ) : isAuthenticated ? (
            <Dropdown align="end">
              <Dropdown.Toggle
                className="ths-account"
                variant="light"
                aria-label="Mở menu tài khoản"
              >
                <Avatar user={user} />
                <span>
                  <UserName user={user} />
                </span>
                <ChevronDown size={14} />
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Header>{user?.email}</Dropdown.Header>
                <Dropdown.Item as={Link} to="/homepage">
                  <LayoutDashboard size={16} /> Góc học tập
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/userprofile">
                  <UserRound size={16} /> Hồ sơ cá nhân
                </Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item
                  onClick={() => {
                    logout();
                    navigate("/");
                  }}
                >
                  <LogOut size={16} /> Đăng xuất
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          ) : (
            <>
              <Link className="ths-header__login" to="/login">
                Đăng nhập
              </Link>
              <Link className="ths-button" to="/register">
                Luyện TOEIC <ArrowUpRight size={16} />
              </Link>
            </>
          )}
          <button
            className="ths-header__menu"
            onClick={() => setOpen(true)}
            aria-label="Mở điều hướng"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
      <Offcanvas
        className="ths-mobile-nav"
        placement="end"
        show={open}
        onHide={() => setOpen(false)}
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>THS English · Luyện TOEIC</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <nav aria-label="Điều hướng di động">
            {nav}
            <Link
              to={isAuthenticated ? "/homepage" : "/register"}
              onClick={() => setOpen(false)}
            >
              {isAuthenticated ? "Góc học tập" : "Tạo tài khoản"}
            </Link>
          </nav>
        </Offcanvas.Body>
      </Offcanvas>
    </header>
  );
}
